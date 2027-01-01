import type { RuntimePlanData, ViewName } from '../data/plan-view';
import { installDialogBehaviors } from './dialogs';

interface State {
  view: ViewName;
  date: string | null;
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function toDateStr(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function parseDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

function weekStartOf(dateStr: string): string {
  const date = parseDate(dateStr)!;
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return toDateStr(date);
}

export function installPlan() {
  const root = document.querySelector<HTMLElement>('[data-plan-root]');
  const dataNode = document.querySelector<HTMLScriptElement>('[data-plan-data]');
  if (!root || !dataNode) return;
  const data = JSON.parse(dataNode.textContent ?? '') as RuntimePlanData;
  const views = data.views;
  const todayStr = toDateStr(new Date());
  const todayInYear = todayStr.slice(0, 4) === String(data.year);

  const controls = root.querySelector<HTMLElement>('[data-controls]')!;
  const sections = Array.from(root.querySelectorAll<HTMLElement>('section[data-view]'));
  const viewLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-view-link]'));
  const prevLink = root.querySelector<HTMLAnchorElement>('[data-period-prev]')!;
  const nextLink = root.querySelector<HTMLAnchorElement>('[data-period-next]')!;
  const titleNode = root.querySelector<HTMLElement>('[data-period-title]')!;
  const todayFeature = root.querySelector<HTMLElement>('[data-today]')!;
  const todayCard = root.querySelector<HTMLElement>('[data-today-card]')!;
  const todayLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-jump-today]'));
  let todayCardBuilt = false;

  function inPlan(value: string | null): value is string {
    if (!value || parseDate(value) === null) return false;
    return value >= data.firstDate && value <= data.lastDate;
  }

  function defaultState(): State {
    if (todayInYear && views.includes('week')) return { view: 'week', date: todayStr };
    return { view: 'year', date: null };
  }

  function resolve(params: URLSearchParams): State {
    const requested = params.get('view');
    const requestedDate = params.get('date');
    if (requested && (views as string[]).includes(requested)) {
      const view = requested as ViewName;
      if (view === 'year') return { view: 'year', date: null };
      if (requestedDate)
        return inPlan(requestedDate) ? { view, date: requestedDate } : defaultState();
      return { view, date: todayInYear ? todayStr : data.firstDate };
    }
    return defaultState();
  }

  function queryFor(state: State): string {
    if (state.view === 'year' || !state.date) return '?view=year';
    const date = state.view === 'month' ? `${state.date.slice(0, 7)}-01` : state.date;
    return `?view=${state.view}&date=${date}`;
  }

  function hrefFor(view: ViewName, state: State): string {
    if (view === 'year') return '?view=year';
    const baseDate = state.date ?? (todayInYear ? todayStr : data.firstDate);
    if (view === 'month') return `?view=month&date=${baseDate.slice(0, 7)}-01`;
    return `?view=week&date=${baseDate}`;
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

  function el<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    className?: string,
    text?: string,
  ): HTMLElementTagNameMap[K] {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function icon(name: 'book' | 'leaf' | 'cross'): Element | null {
    const template = document.querySelector<HTMLTemplateElement>(`template[data-icon="${name}"]`);
    const svg = template?.content.firstElementChild;
    return svg ? (svg.cloneNode(true) as Element) : null;
  }

  function featuredCard(options: {
    kind: 'reading' | 'lent' | 'rest';
    date?: string;
    readingDate?: string;
    lentDate?: string;
    iconName: 'book' | 'leaf' | 'cross';
    meta?: string[];
    tag?: string;
    title: string;
    sub?: string;
  }): HTMLElement {
    const interactive = Boolean(options.readingDate || options.lentDate);
    const card = el(
      interactive ? 'button' : 'div',
      `bible-card bible-featured bible-featured-${options.kind}`,
    );
    if (interactive) (card as HTMLButtonElement).type = 'button';
    if (options.readingDate) card.dataset.readingDate = options.readingDate;
    if (options.lentDate) card.dataset.lentDate = options.lentDate;
    if (options.date) card.dataset.date = options.date;

    const top = el('span', 'bible-card-top');
    const iconWrap = el('span', 'bible-card-icon');
    const svg = icon(options.iconName);
    if (svg) iconWrap.append(svg);
    top.append(iconWrap);
    const meta = el('span', 'bible-card-meta');
    for (const line of options.meta ?? []) meta.append(el('span', undefined, line));
    top.append(meta);
    top.append(el('span', 'bible-today-pill', data.labels.today));
    card.append(top);
    if (options.tag) card.append(el('span', 'bible-lent-tag', options.tag));
    card.append(el('span', 'bible-card-book', options.title));
    if (options.sub) {
      const foot = el('span', 'bible-card-foot');
      foot.append(el('span', 'bible-card-sub', options.sub));
      card.append(foot);
    }
    return card;
  }

  function renderTodayCard() {
    if (todayCardBuilt) return;
    todayCardBuilt = true;
    const reading = data.readings[todayStr];
    const lentIndex = data.lentIndex[todayStr];
    let card: HTMLElement;
    if (reading && reading.book && reading.chapter !== null) {
      card = featuredCard({
        kind: 'reading',
        date: todayStr,
        readingDate: todayStr,
        iconName: 'book',
        meta: [reading.dateLabel, reading.weekday],
        title: data.books[reading.book]!,
        ...(reading.chapterLabel ? { sub: reading.chapterLabel } : {}),
      });
    } else if (reading) {
      card = featuredCard({
        kind: 'rest',
        date: todayStr,
        iconName: 'leaf',
        meta: [reading.dateLabel, reading.weekday],
        title: data.labels.restTitle,
      });
    } else if (lentIndex !== undefined) {
      const week = data.lentWeeks[lentIndex]!;
      card = featuredCard({
        kind: 'lent',
        date: todayStr,
        lentDate: todayStr,
        iconName: 'cross',
        tag: `${data.labels.lent} · ${week.week}`,
        title: week.theme,
        sub: week.scripture,
      });
    } else {
      card = featuredCard({
        kind: 'rest',
        iconName: 'leaf',
        title: data.labels.meditationPrayer,
        sub: data.labels.meditationPrayerBody,
      });
    }
    todayCard.replaceChildren(card);
  }

  function markToday() {
    const currentMonth = todayStr.slice(0, 7);
    for (const card of root!.querySelectorAll<HTMLElement>('[data-date]')) {
      const isToday = card.dataset.date === todayStr;
      card.classList.toggle('is-today', isToday);
      const pill = card.querySelector<HTMLElement>('.bible-today-pill');
      if (pill) pill.hidden = !isToday;
    }
    for (const monthCard of root!.querySelectorAll<HTMLElement>('[data-month-card]')) {
      monthCard.classList.toggle(
        'is-current-month',
        todayInYear && monthCard.dataset.monthCard === currentMonth,
      );
    }
  }

  function show(state: State, mode: 'push' | 'replace') {
    const url = new URL(location.href);
    url.search = queryFor(state);
    if (mode === 'push') history.pushState(null, '', url);
    else history.replaceState(null, '', url);

    const anchorDate = state.date ?? data.firstDate;
    const weekKey = state.view === 'week' ? weekStartOf(anchorDate) : '';
    const monthKey = state.view === 'month' ? anchorDate.slice(0, 7) : '';

    for (const section of sections) {
      const view = section.dataset.view;
      let active = view === state.view;
      if (active && view === 'week') active = section.dataset.weekStart === weekKey;
      if (active && view === 'month') active = section.dataset.month === monthKey;
      section.hidden = !active;
    }

    if (state.view === 'week') {
      const index = data.weeks.findIndex((week) => week.start === weekKey);
      const current = data.weeks[index];
      if (current) titleNode.textContent = current.title;
      setArrow(
        prevLink,
        index > 0 ? { view: 'week', date: data.weeks[index - 1]!.start } : null,
        data.labels.previousWeek,
      );
      setArrow(
        nextLink,
        index >= 0 && index < data.weeks.length - 1
          ? { view: 'week', date: data.weeks[index + 1]!.start }
          : null,
        data.labels.nextWeek,
      );
    } else if (state.view === 'month') {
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
      setArrow(prevLink, null, data.labels.previousWeek);
      setArrow(nextLink, null, data.labels.nextWeek);
    }

    for (const link of viewLinks) {
      const view = link.dataset.viewLink as ViewName;
      if (view === state.view) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
      link.href = hrefFor(view, state);
    }

    const weekAvailable = todayInYear && views.includes('week');
    for (const link of todayLinks) {
      link.hidden = !weekAvailable;
      if (weekAvailable) link.href = queryFor({ view: 'week', date: todayStr });
    }

    const feature = state.view === 'week' && todayInYear;
    todayFeature.hidden = !feature;
    if (feature) renderTodayCard();
    markToday();
  }

  const readingDialog = document.getElementById('reading-dialog') as HTMLDialogElement | null;
  const lentDialog = document.getElementById('lent-dialog') as HTMLDialogElement | null;

  function openReading(date: string) {
    if (!readingDialog) return;
    const reading = data.readings[date];
    if (!reading || !reading.book || reading.chapter === null) return;
    readingDialog.querySelector('[data-reading-meta]')!.textContent =
      `${reading.dateLabel} ${reading.weekday}`;
    readingDialog.querySelector('[data-reading-title]')!.textContent =
      `${data.books[reading.book]!} ${reading.chapterLabel ?? ''}`.trim();
    const bibleLink = readingDialog.querySelector<HTMLAnchorElement>('[data-reading-bible]')!;
    bibleLink.hidden = !reading.bibleUrl;
    bibleLink.href = reading.bibleUrl ?? '';
    readingDialog.querySelector<HTMLAnchorElement>('[data-reading-guide]')!.href = data.guideHref;
    readingDialog.querySelector<HTMLAnchorElement>('[data-reading-book]')!.href =
      `${data.base}books/${reading.book}/`;
    readingDialog.showModal();
  }

  function openLent(date: string) {
    if (!lentDialog) return;
    const index = data.lentIndex[date];
    if (index === undefined) return;
    const week = data.lentWeeks[index]!;
    lentDialog.querySelector('[data-lent-kicker]')!.textContent =
      `${data.labels.lent} · ${week.week}`;
    lentDialog.querySelector('[data-lent-title]')!.textContent = week.theme;
    lentDialog.querySelector('[data-lent-scripture]')!.textContent = week.scripture;
    lentDialog.querySelector<HTMLAnchorElement>('[data-lent-bible]')!.href = week.bibleUrl;
    lentDialog.querySelector('[data-lent-message]')!.textContent = week.message;
    lentDialog.querySelector('[data-lent-action]')!.textContent = week.action;
    const toolsRow = lentDialog.querySelector<HTMLElement>('[data-lent-tools-row]')!;
    const toolsText = lentDialog.querySelector<HTMLElement>('[data-lent-tools]')!;
    toolsRow.hidden = !week.tools;
    toolsText.textContent = week.tools ?? '';
    lentDialog.showModal();
  }

  installDialogBehaviors(root);

  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const navLink = event.target.closest<HTMLAnchorElement>('a[data-nav]');
    if (navLink) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      const target = new URL(navLink.href, location.href);
      show(resolve(target.searchParams), 'push');
      return;
    }
    const readingTrigger = event.target.closest<HTMLElement>('[data-reading-date]');
    if (readingTrigger) {
      openReading(readingTrigger.dataset.readingDate!);
      return;
    }
    const lentTrigger = event.target.closest<HTMLElement>('[data-lent-date]');
    if (lentTrigger) openLent(lentTrigger.dataset.lentDate!);
  });

  window.addEventListener('popstate', () => {
    show(resolve(new URLSearchParams(location.search)), 'replace');
  });

  for (const link of viewLinks) {
    link.hidden = !views.includes(link.dataset.viewLink as ViewName);
  }
  show(resolve(new URLSearchParams(location.search)), 'replace');
  controls.hidden = false;
}
