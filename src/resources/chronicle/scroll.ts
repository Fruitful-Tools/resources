function enableDrag(track: HTMLElement) {
  let start: { x: number; left: number } | undefined;
  track.addEventListener('pointerdown', (event) => {
    // Touch and trackpad scrolling use the browser's native momentum.
    if (event.pointerType === 'mouse' && event.button === 0) {
      start = { x: event.clientX, left: track.scrollLeft };
    }
  });
  track.addEventListener('pointermove', (event) => {
    if (!start || !(event.buttons & 1)) return;
    const dx = event.clientX - start.x;
    if (!track.hasPointerCapture(event.pointerId)) {
      // Leave simple clicks on bars alone.
      if (Math.abs(dx) < 4) return;
      track.setPointerCapture(event.pointerId);
    }
    track.scrollLeft = start.left - dx * 1.5;
  });
  function stop() {
    start = undefined;
  }
  track.addEventListener('pointerup', stop);
  track.addEventListener('pointercancel', stop);
  track.addEventListener('lostpointercapture', stop);
  track.addEventListener('pointerleave', stop);
}

export function installTimelines(root: HTMLElement) {
  let position = Number(root.dataset.initialOffset);
  const rows = Array.from(root.querySelectorAll<HTMLElement>('.roll'), (section) => {
    const track = section.querySelector<HTMLElement>('.timeline-track')!;
    const toggle = section.querySelector<HTMLButtonElement>('[data-collapse]')!;
    const actions = section.querySelector<HTMLElement>('.scroll-actions')!;
    const [previous, next] = actions.querySelectorAll('button');
    return { track, toggle, actions, previous, next };
  });

  function align() {
    if (root.hidden) return;
    for (const { track, previous, next } of rows) {
      if (track.hidden) continue;
      if (track.scrollLeft !== position) track.scrollLeft = position;
      previous.disabled = track.scrollLeft <= 0;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    }
  }

  for (const { track, toggle, actions } of rows) {
    toggle.disabled = false;
    actions.hidden = false;
    toggle.addEventListener('click', () => {
      track.hidden = !track.hidden;
      actions.hidden = track.hidden;
      toggle.setAttribute('aria-expanded', String(!track.hidden));
      align();
    });
    track.addEventListener('scroll', () => {
      if (track.hidden || root.hidden || position === track.scrollLeft) return;
      position = track.scrollLeft;
      align();
    });
    for (const button of actions.querySelectorAll('button')) {
      button.addEventListener('click', () => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        track.scrollBy({
          left: Number(button.dataset.direction) * track.clientWidth * 0.8,
          behavior: reduced ? 'instant' : 'smooth',
        });
      });
    }
    enableDrag(track);
  }

  // Older browsers need the button's declarative dialog command emulated.
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    root.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const id = event.target.closest('button[commandfor]')?.getAttribute('commandfor');
      if (id) (document.getElementById(id) as HTMLDialogElement).showModal();
    });
  }
  root.addEventListener('click', (event) => {
    const dialog = event.target;
    if (!(dialog instanceof HTMLDialogElement)) return;
    const box = dialog.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      dialog.close();
  });
  root.addEventListener(
    'close',
    (event) => {
      if (event.target instanceof HTMLDialogElement)
        event.target.querySelector('details')?.removeAttribute('open');
    },
    true,
  );
  new ResizeObserver(align).observe(root);
  align();
}
