import { parseDate, toDateStr } from './dates';

type ArchiveView = 'month' | 'year';

interface State {
  view: ArchiveView;
  date: string | null;
}

interface ArchiveRuntimeData {
  year: number;
  views: ArchiveView[];
  firstDate: string;
  lastDate: string;
  months: { key: string; title: string }[];
  labels: { previousMonth: string; nextMonth: string };
}

export function installArchive() {
  const root = document.querySelector<HTMLElement>('[data-archive-root]');
  const dataNode = document.querySelector<HTMLScriptElement>('[data-archive-data]');
  if (!root || !dataNode) return;
  const data = JSON.parse(dataNode.textContent ?? '') as ArchiveRuntimeData;
  const todayStr = toDateStr(new Date());
  const todayInYear = todayStr.slice(0, 4) === String(data.year);

  const controls = root.querySelector<HTMLElement>('[data-controls]')!;
  const sections = Array.from(root.querySelectorAll<HTMLElement>('section[data-view]'));
  const viewLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-view-link]'));
  const prevLink = root.querySelector<HTMLAnchorElement>('[data-period-prev]')!;
  const nextLink = root.querySelector<HTMLAnchorElement>('[data-period-next]')!;
  const titleNode = root.querySelector<HTMLElement>('[data-period-title]')!;
  const todayLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-jump-today]'));

  function inPlan(value: string | null): value is string {
    if (!value || parseDate(value) === null) return false;
    return value >= data.firstDate && value <= data.lastDate;
  }

  function defaultState(): State {
    return { view: 'year', date: null };
  }

  function resolve(params: URLSearchParams): State {
    const requested = params.get('view');
    const requestedDate = params.get('date');
    if (requested && (data.views as string[]).includes(requested)) {
      const view = requested as ArchiveView;
      if (view === 'year') return defaultState();
      if (requestedDate)
        return inPlan(requestedDate) ? { view, date: requestedDate } : defaultState();
      return { view, date: todayInYear ? todayStr : data.firstDate };
    }
    return defaultState();
  }

  function queryFor(state: State): string {
    if (state.view === 'year' || !state.date) return '?view=year';
    return `?view=month&date=${state.date.slice(0, 7)}-01`;
  }

  function hrefFor(view: ArchiveView, state: State): string {
    if (view === 'year') return '?view=year';
    const baseDate = state.date ?? (todayInYear ? todayStr : data.firstDate);
    return `?view=month&date=${baseDate.slice(0, 7)}-01`;
  }

  function setArrow(link: HTMLAnchorElement, target: State | null, label: string) {
    link.setAttribute('aria-label', label);
    if (target) {
      link.hidden = false;
      link.href = queryFor(target);
    } else {
      link.hidden = true;
      link.removeAttribute('href');
    }
  }

  function show(state: State, mode: 'push' | 'replace') {
    const url = new URL(location.href);
    url.search = queryFor(state);
    if (mode === 'push') history.pushState(null, '', url);
    else history.replaceState(null, '', url);

    const monthKey = state.view === 'month' ? (state.date ?? data.firstDate).slice(0, 7) : '';
    for (const section of sections) {
      const view = section.dataset.view;
      let active = view === state.view;
      if (active && view === 'month') active = section.dataset.month === monthKey;
      section.hidden = !active;
    }

    if (state.view === 'month') {
      const index = data.months.findIndex((month) => month.key === monthKey);
      const current = data.months[index];
      if (current) titleNode.textContent = current.title;
      setArrow(
        prevLink,
        index > 0 ? { view: 'month', date: `${data.months[index - 1]!.key}-01` } : null,
        data.labels.previousMonth,
      );
      setArrow(
        nextLink,
        index >= 0 && index < data.months.length - 1
          ? { view: 'month', date: `${data.months[index + 1]!.key}-01` }
          : null,
        data.labels.nextMonth,
      );
    } else {
      titleNode.textContent = String(data.year);
      setArrow(prevLink, null, data.labels.previousMonth);
      setArrow(nextLink, null, data.labels.nextMonth);
    }

    for (const link of viewLinks) {
      const view = link.dataset.viewLink as ArchiveView;
      if (view === state.view) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
      link.href = hrefFor(view, state);
    }

    for (const link of todayLinks) {
      link.hidden = !todayInYear;
      if (todayInYear) link.href = queryFor({ view: 'month', date: todayStr });
    }
  }

  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const navLink = event.target.closest<HTMLAnchorElement>('a[data-nav]');
    if (!navLink) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    const target = new URL(navLink.href, location.href);
    show(resolve(target.searchParams), 'push');
  });

  window.addEventListener('popstate', () => {
    show(resolve(new URLSearchParams(location.search)), 'replace');
  });

  for (const link of viewLinks) {
    link.hidden = !data.views.includes(link.dataset.viewLink as ArchiveView);
  }
  show(resolve(new URLSearchParams(location.search)), 'replace');
  controls.hidden = false;
}
