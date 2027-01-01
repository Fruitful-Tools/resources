export function installViewControls() {
  const actions = document.getElementById('chronicle-actions')!;
  const toggle = document.querySelector<HTMLButtonElement>('.mobile-toggle')!;
  const timeline = document.getElementById('chronicle-scroll')!;
  const graph = document.getElementById('chronicle-graph')!;
  const buttons = actions.querySelectorAll<HTMLButtonElement>('[data-view]');
  const key = 'chronicle.view';

  function setMenu(open: boolean) {
    toggle.setAttribute('aria-expanded', String(open));
    actions.classList.toggle('expanded', open);
  }

  function renderView() {
    const view = new URLSearchParams(location.search).get('view');
    const showingGraph = view === 'graph';
    graph.hidden = !showingGraph;
    timeline.hidden = showingGraph;
    for (const button of buttons) {
      const pressed = button.dataset.view === (showingGraph ? 'graph' : 'scroll');
      button.setAttribute('aria-pressed', String(pressed));
    }
    try {
      localStorage.setItem(key, showingGraph ? 'graph' : 'scroll');
    } catch {
      // A blocked preference store leaves the URL fully functional.
    }
  }

  function changeView(graphSelected: boolean) {
    const url = new URL(location.href);
    if (graphSelected) url.searchParams.set('view', 'graph');
    else url.searchParams.delete('view');
    history.replaceState(history.state, '', url);
    // Keep the language, account and sharing targets current as the URL changes.
    window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
  }

  window.addEventListener('popstate', renderView);
  let storedGraph = false;
  try {
    storedGraph = localStorage.getItem(key) === 'graph';
  } catch {
    // Use the default timeline on first visit.
  }
  if (storedGraph && !new URLSearchParams(location.search).has('view')) changeView(true);
  else renderView();
  actions.hidden = false;
  toggle.hidden = false;

  toggle.addEventListener('click', () => {
    const open = !actions.classList.contains('expanded');
    setMenu(open);
    if (open) buttons[0]?.focus();
  });
  for (const button of buttons) {
    button.addEventListener('click', () => {
      changeView(button.dataset.view === 'graph');
      if (actions.classList.contains('expanded')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }
  document.addEventListener('click', (event) => {
    if (event.target instanceof Element && !event.target.closest('.banner')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' &&
      actions.classList.contains('expanded') &&
      !event.defaultPrevented
    ) {
      setMenu(false);
      toggle.focus();
    }
  });
}
