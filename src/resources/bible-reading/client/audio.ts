interface AudioItemData {
  title: string;
  url: string;
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${String(remainder).padStart(2, '0')}`;
}

export function installAudioPlayers() {
  for (const root of document.querySelectorAll<HTMLElement>('[data-audio-root]')) {
    const dataNode = root.querySelector<HTMLScriptElement>('[data-audio-data]');
    if (!dataNode) continue;
    const items = JSON.parse(dataNode.textContent ?? '') as AudioItemData[];
    if (items.length === 0) continue;

    const audio = root.querySelector<HTMLAudioElement>('[data-audio-element]')!;
    const toggle = root.querySelector<HTMLButtonElement>('[data-audio-toggle]')!;
    const playIcon = toggle.querySelector<HTMLElement>('[data-icon-play]')!;
    const pauseIcon = toggle.querySelector<HTMLElement>('[data-icon-pause]')!;
    const now = root.querySelector<HTMLElement>('[data-audio-now]')!;
    const speedButton = root.querySelector<HTMLButtonElement>('[data-audio-speed]')!;
    const speedValue = speedButton.querySelector<HTMLElement>('[data-audio-speed-value]')!;
    const seek = root.querySelector<HTMLInputElement>('[data-audio-seek]')!;
    const currentTime = root.querySelector<HTMLElement>('[data-audio-current]')!;
    const durationTime = root.querySelector<HTMLElement>('[data-audio-duration]')!;
    const rows = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-audio-index]'));
    const playLabel = root.dataset.labelPlay ?? 'Play';
    const pauseLabel = root.dataset.labelPause ?? 'Pause';
    let index = 0;
    let rate = 1;

    function renderPlay() {
      const playing = !audio.paused;
      playIcon.hidden = playing;
      pauseIcon.hidden = !playing;
      toggle.setAttribute('aria-label', playing ? pauseLabel : playLabel);
    }

    function syncRows() {
      rows.forEach((row, rowIndex) => {
        const active = rowIndex === index;
        row.classList.toggle('is-active', active);
        if (active) row.setAttribute('aria-current', 'true');
        else row.removeAttribute('aria-current');
      });
    }

    function load(nextIndex: number, autoplay: boolean) {
      const item = items[nextIndex];
      if (!item) return;
      index = nextIndex;
      audio.src = item.url;
      audio.playbackRate = rate;
      now.textContent = item.title;
      currentTime.textContent = '0:00';
      durationTime.textContent = '0:00';
      seek.max = '100';
      seek.value = '0';
      syncRows();
      if (autoplay) void audio.play().catch(() => renderPlay());
    }

    toggle.addEventListener('click', () => {
      if (!audio.getAttribute('src')) load(index, true);
      else if (audio.paused) void audio.play().catch(() => renderPlay());
      else audio.pause();
    });

    speedButton.addEventListener('click', () => {
      const nextRate = SPEEDS[(SPEEDS.indexOf(rate) + 1) % SPEEDS.length]!;
      rate = nextRate;
      audio.playbackRate = rate;
      speedValue.textContent = `${rate}x`;
    });

    rows.forEach((row, rowIndex) => {
      row.addEventListener('click', () => {
        if (rowIndex === index && audio.getAttribute('src')) {
          if (audio.paused) void audio.play().catch(() => renderPlay());
          else audio.pause();
        } else {
          load(rowIndex, true);
        }
      });
    });

    seek.addEventListener('input', () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Number(seek.value);
      }
    });

    audio.addEventListener('play', renderPlay);
    audio.addEventListener('pause', renderPlay);
    audio.addEventListener('loadedmetadata', () => {
      durationTime.textContent = formatTime(audio.duration);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        seek.max = String(Math.floor(audio.duration));
      }
    });
    audio.addEventListener('timeupdate', () => {
      currentTime.textContent = formatTime(audio.currentTime);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        seek.value = String(Math.round(audio.currentTime));
      }
    });
    audio.addEventListener('ended', () => {
      if (index < items.length - 1) load(index + 1, true);
      else renderPlay();
    });

    syncRows();
    renderPlay();
  }
}
