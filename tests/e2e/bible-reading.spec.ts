import { expect, test } from './public';

const editions = [
  {
    language: 'zh-TW',
    path: '/bible-reading/',
    alternate: '/en/bible-reading/',
    home: '/',
    yearTitle: '2026 讀經計劃',
    guide: '靈修指引',
    study: '研讀資源',
    close: '關閉',
    play: '播放',
    playbackSpeed: '播放速度',
    rest: '休息/補足',
    meditation: '默想與禱告',
    lent: '大齋期',
    today: '今日',
    weekTitle: '3/2 - 3/8',
    week2Title: '2/2 - 2/8',
    firstWeekTitle: '12/29 - 1/4',
    febWeekTitle: '1/26 - 2/1',
    febTitle: '二月 2026',
    janTitle: '一月 2026',
    readingTitle: '哥林多後書 第 10 章',
    readingBook: '哥林多後書',
    readingChapter: '第 10 章',
    readingDate: '3月4日',
    readingMeta: '3月4日 週三',
    readingBible: 'https://www.bible.com/zh-TW/bible/139/2CO.10.RCUV',
    lentRow: '大齋期: 對抗試探',
    lentTheme: '對抗試探',
    lentKicker: '大齋期 · 第一週',
    lentScripture: '馬太福音 4:1-11',
    lentBible: 'https://www.bible.com/bible/46/MAT.4.CUNP',
    lent4Theme: '看見與盲目',
    lent4Kicker: '大齋期 · 第四週',
    lent4Scripture: '約翰福音 9:1-41',
    lent4Bible: 'https://www.bible.com/bible/46/JHN.9.CUNP',
    bookTitle: '馬太福音 研讀資源',
    bookName: '馬太福音',
    audioTitle: '馬太福音 - Matthew',
    audioMeta: '孫寶玲 博士',
    lessonCount: '35 課',
    firstLesson: '馬太福音 第1課',
    secondLesson: '馬太福音 第2課',
    firstDuration: '14:57',
    stepName: '準備',
  },
  {
    language: 'en',
    path: '/en/bible-reading/',
    alternate: '/bible-reading/',
    home: '/en/',
    yearTitle: '2026 Reading Plan',
    guide: 'Meditation Guide',
    study: 'Study Resources',
    close: 'Close',
    play: 'Play',
    playbackSpeed: 'Playback speed',
    rest: 'Catch-up/Rest',
    meditation: 'Meditation & Prayer',
    lent: 'Lent',
    today: 'Today',
    weekTitle: 'Mar 2 - Mar 8',
    week2Title: 'Feb 2 - Feb 8',
    firstWeekTitle: 'Dec 29 - Jan 4',
    febWeekTitle: 'Jan 26 - Feb 1',
    febTitle: 'February 2026',
    janTitle: 'January 2026',
    readingTitle: '2 Corinthians Chapter 10',
    readingBook: '2 Corinthians',
    readingChapter: 'Chapter 10',
    readingDate: 'Mar 4',
    readingMeta: 'Mar 4 Wed',
    readingBible: 'https://www.bible.com/bible/59/2CO.10.ESV',
    lentRow: 'Lent: Confronting Temptation',
    lentTheme: 'Confronting Temptation',
    lentKicker: 'Lent · Week 1',
    lentScripture: 'Matthew 4:1-11',
    lentBible: 'https://www.bible.com/bible/111/MAT.4.NIV',
    lent4Theme: 'Seeing and Blindness',
    lent4Kicker: 'Lent · Week 4',
    lent4Scripture: 'John 9:1-41',
    lent4Bible: 'https://www.bible.com/bible/111/JHN.9.NIV',
    bookTitle: 'Matthew Study Resources',
    bookName: 'Matthew',
    audioTitle: '',
    audioMeta: '',
    lessonCount: '',
    firstLesson: '',
    secondLesson: '',
    firstDuration: '',
    stepName: 'Prepare (Statio)',
  },
] as const;

const outsidePlan = new Date('2027-01-01T12:00:00');

for (const edition of editions) {
  test(`${edition.language} defaults to the year view outside the plan year`, async ({ page }) => {
    await page.clock.setFixedTime(outsidePlan);
    await page.goto(edition.path);
    await expect(page).toHaveURL(edition.path + '?view=year');
    await expect(page.locator('h1')).toHaveText(edition.yearTitle);
    await expect(page.locator('[data-controls]')).toBeVisible();
    await expect(page.locator('section[data-view="year"]')).toBeVisible();
    await expect(page.locator('section[data-view="month"]:visible')).toHaveCount(0);
    await expect(page.locator('section[data-view="week"]:visible')).toHaveCount(0);
    await expect(page.locator('[data-period-title]')).toHaveText('2026');
    await expect(page.locator('[data-period-prev]')).toBeHidden();
    await expect(page.locator('[data-period-next]')).toBeHidden();
    await expect(page.locator('[data-jump-today]')).toBeHidden();
    await expect(page.locator('[data-today]')).toBeHidden();
    await expect(page.locator('[data-view-link="year"]')).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('[data-month-card]')).toHaveCount(12);
    await expect(page.locator('.bible-month-card.is-current-month')).toHaveCount(0);
    await expect(page.locator('.is-today')).toHaveCount(0);

    await page.locator('[data-month-card="2026-02"]').click();
    await expect(page).toHaveURL(edition.path + '?view=month&date=2026-02-01');
    await expect(page.locator('section[data-view="month"]:visible')).toHaveAttribute(
      'data-month',
      '2026-02',
    );
    await expect(page.locator('[data-period-title]')).toHaveText(edition.febTitle);
    await expect(page.locator('[data-view-link="month"]')).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('[data-view-link="week"]')).toHaveAttribute(
      'href',
      '?view=week&date=2026-02-01',
    );
    await page.locator('[data-period-prev]').click();
    await expect(page).toHaveURL(edition.path + '?view=month&date=2026-01-01');
    await expect(page.locator('[data-period-title]')).toHaveText(edition.janTitle);
    await expect(page.locator('[data-period-prev]')).toBeHidden();
    await page.goBack();
    await expect(page).toHaveURL(edition.path + '?view=month&date=2026-02-01');
    await expect(page.locator('[data-period-title]')).toHaveText(edition.febTitle);

    await page.locator('[data-view-link="week"]').click();
    await expect(page).toHaveURL(edition.path + '?view=week&date=2026-02-01');
    await expect(page.locator('section[data-view="week"]:visible')).toHaveAttribute(
      'data-week-start',
      '2026-01-26',
    );
    await expect(page.locator('[data-period-title]')).toHaveText(edition.febWeekTitle);
    await expect(page.locator('[data-view-link="week"]')).toHaveAttribute('aria-current', 'page');
    await page.locator('[data-period-next]').click();
    await expect(page).toHaveURL(edition.path + '?view=week&date=2026-02-02');
    await expect(page.locator('[data-period-title]')).toHaveText(edition.week2Title);
  });

  test(`${edition.language} week view opens the reading dialog`, async ({ page }) => {
    await page.clock.setFixedTime(outsidePlan);
    await page.goto(edition.path + '?view=week&date=2026-03-04');
    await expect(page.locator('section[data-view="week"]:visible')).toHaveAttribute(
      'data-week-start',
      '2026-03-02',
    );
    await expect(page.locator('[data-period-title]')).toHaveText(edition.weekTitle);
    const card = page.locator('section[data-view="week"]:visible [data-reading-date="2026-03-04"]');
    await expect(card).toContainText(edition.readingBook);
    await expect(card).toContainText(edition.readingChapter);
    await expect(card).toContainText(edition.readingDate);

    await card.click();
    const dialog = page.locator('#reading-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleName(edition.readingTitle);
    await expect(dialog.locator('[data-reading-meta]')).toHaveText(edition.readingMeta);
    await expect(dialog.locator('[data-reading-title]')).toHaveText(edition.readingTitle);
    const bible = dialog.locator('[data-reading-bible]');
    await expect(bible).toHaveAttribute('href', edition.readingBible);
    await expect(bible).toHaveAttribute('target', '_blank');
    await expect(dialog.locator('[data-reading-guide]')).toHaveAttribute(
      'href',
      edition.path + 'meditation-guide/',
    );
    await expect(dialog.locator('[data-reading-book]')).toHaveAttribute(
      'href',
      edition.path + 'books/2-corinthians/',
    );

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(card).toBeFocused();
    await card.click();
    await dialog.getByRole('button', { name: edition.close }).click();
    await expect(dialog).toBeHidden();
    await expect(card).toBeFocused();
  });

  test(`${edition.language} month view and Lent dialogs`, async ({ page }) => {
    await page.clock.setFixedTime(outsidePlan);
    await page.goto(edition.path + '?view=month&date=2026-02-01');
    await expect(page.locator('section[data-view="month"]:visible')).toHaveAttribute(
      'data-month',
      '2026-02',
    );
    const lentRow = page.locator(
      'section[data-view="month"]:visible [data-lent-date="2026-02-28"]',
    );
    await expect(lentRow).toContainText(edition.lentRow);
    await lentRow.click();
    const dialog = page.locator('#lent-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleName(edition.lentTheme);
    await expect(dialog.locator('[data-lent-kicker]')).toHaveText(edition.lentKicker);
    await expect(dialog.locator('[data-lent-scripture]')).toHaveText(edition.lentScripture);
    await expect(dialog.locator('[data-lent-bible]')).toHaveAttribute('href', edition.lentBible);
    await expect(dialog.locator('[data-lent-message]')).not.toBeEmpty();
    await expect(dialog.locator('[data-lent-action]')).not.toBeEmpty();
    await expect(dialog.locator('[data-lent-tools-row]')).toBeVisible();
    await expect(dialog.locator('[data-lent-tools]')).not.toBeEmpty();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(lentRow).toBeFocused();

    await page.goto(edition.path + '?view=week&date=2026-03-21');
    await expect(page.locator('section[data-view="week"]:visible')).toHaveAttribute(
      'data-week-start',
      '2026-03-16',
    );
    const lent4 = page.locator('section[data-view="week"]:visible [data-lent-date="2026-03-21"]');
    await expect(lent4).toContainText(edition.lent4Theme);
    await lent4.click();
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleName(edition.lent4Theme);
    await expect(dialog.locator('[data-lent-kicker]')).toHaveText(edition.lent4Kicker);
    await expect(dialog.locator('[data-lent-scripture]')).toHaveText(edition.lent4Scripture);
    await expect(dialog.locator('[data-lent-bible]')).toHaveAttribute('href', edition.lent4Bible);
    await expect(dialog.locator('[data-lent-tools-row]')).toBeHidden();
    await expect(dialog.locator('[data-lent-tools]')).toHaveText('');
    await dialog.getByRole('button', { name: edition.close }).click();
    await expect(dialog).toBeHidden();
    await expect(lent4).toBeFocused();
  });

  test(`${edition.language} highlights today inside the plan year`, async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-03-04T12:00:00'));
    await page.goto(edition.path);
    await expect(page).toHaveURL(edition.path + '?view=week&date=2026-03-04');
    await expect(page.locator('[data-today]')).toBeVisible();
    const featured = page.locator('[data-today-card] .bible-featured');
    await expect(featured).toHaveClass(/bible-featured-reading/);
    await expect(featured).toContainText(edition.readingBook);
    await expect(featured).toContainText(edition.readingChapter);
    await expect(featured.locator('.bible-today-pill')).toHaveText(edition.today);
    const todayCard = page.locator('section[data-view="week"]:visible [data-date="2026-03-04"]');
    await expect(todayCard).toHaveClass(/is-today/);
    await expect(todayCard.locator('.bible-today-pill')).toBeVisible();
    const otherCard = page.locator('section[data-view="week"]:visible [data-date="2026-03-05"]');
    await expect(otherCard).not.toHaveClass(/is-today/);
    await expect(otherCard.locator('.bible-today-pill')).toBeHidden();
    const jump = page.locator('[data-jump-today]');
    await expect(jump).toBeVisible();
    await expect(jump).toHaveAttribute('href', '?view=week&date=2026-03-04');

    await featured.click();
    await expect(page.locator('#reading-dialog')).toBeVisible();
    await page.keyboard.press('Escape');

    await page.locator('[data-view-link="month"]').click();
    await expect(page).toHaveURL(edition.path + '?view=month&date=2026-03-01');
    const monthRow = page.locator(
      'section[data-view="month"]:visible [data-reading-date="2026-03-04"]',
    );
    await expect(monthRow).toHaveClass(/is-today/);
    await expect(monthRow.locator('.bible-today-pill')).toBeVisible();

    await page.locator('[data-view-link="year"]').click();
    await expect(page).toHaveURL(edition.path + '?view=year');
    await expect(page.locator('[data-month-card="2026-03"]')).toHaveClass(/is-current-month/);
    await expect(page.locator('[data-month-card="2026-02"]')).not.toHaveClass(/is-current-month/);
    await jump.click();
    await expect(page).toHaveURL(edition.path + '?view=week&date=2026-03-04');
    await expect(page.locator('section[data-view="week"]:visible')).toHaveAttribute(
      'data-week-start',
      '2026-03-02',
    );
  });

  test(`${edition.language} today card covers rest days and Lent weekends`, async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-02-21T12:00:00'));
    await page.goto(edition.path);
    await expect(page).toHaveURL(edition.path + '?view=week&date=2026-02-21');
    const saturday = page.locator('[data-today-card] .bible-featured');
    await expect(saturday).toHaveClass(/bible-featured-rest/);
    await expect(saturday).toContainText(edition.meditation);
    await expect(saturday).not.toHaveAttribute('data-reading-date');
    const saturdayCard = page.locator('section[data-view="week"]:visible [data-date="2026-02-21"]');
    await expect(saturdayCard).toHaveClass(/is-today/);
    await expect(saturdayCard.locator('.bible-today-pill')).toBeVisible();

    await page.clock.setFixedTime(new Date('2026-12-31T12:00:00'));
    await page.goto(edition.path);
    await expect(page).toHaveURL(edition.path + '?view=week&date=2026-12-31');
    const restDay = page.locator('[data-today-card] .bible-featured');
    await expect(restDay).toHaveClass(/bible-featured-rest/);
    await expect(restDay).toContainText(edition.rest);
    await expect(restDay).not.toHaveAttribute('data-reading-date');

    await page.clock.setFixedTime(new Date('2026-03-21T12:00:00'));
    await page.goto(edition.path);
    await expect(page).toHaveURL(edition.path + '?view=week&date=2026-03-21');
    const lentDay = page.locator('[data-today-card] .bible-featured');
    await expect(lentDay).toHaveClass(/bible-featured-lent/);
    await expect(lentDay).toContainText(edition.lent4Theme);
    await expect(lentDay).toContainText(edition.lent4Scripture);
    await lentDay.click();
    await expect(page.locator('#lent-dialog')).toBeVisible();
    await expect(page.locator('#lent-dialog')).toHaveAccessibleName(edition.lent4Theme);
    await expect(page.locator('#lent-dialog [data-lent-tools-row]')).toBeHidden();
  });

  test(`${edition.language} resolves missing or invalid view parameters`, async ({ page }) => {
    await page.clock.setFixedTime(outsidePlan);
    await page.goto(edition.path + '?view=month&date=2026-13-01');
    await expect(page).toHaveURL(edition.path + '?view=year');
    await expect(page.locator('section[data-view="year"]')).toBeVisible();

    await page.goto(edition.path + '?view=bogus&date=2026-03-04');
    await expect(page).toHaveURL(edition.path + '?view=year');

    await page.goto(edition.path + '?view=week');
    await expect(page).toHaveURL(edition.path + '?view=week&date=2026-01-01');
    await expect(page.locator('section[data-view="week"]:visible')).toHaveAttribute(
      'data-week-start',
      '2025-12-29',
    );
    await expect(page.locator('[data-period-title]')).toHaveText(edition.firstWeekTitle);
    await expect(page.locator('[data-period-prev]')).toBeHidden();
    await expect(page.locator('[data-period-next]')).toBeVisible();

    await page.goto(edition.path + '?view=year&date=2026-03-04');
    await expect(page).toHaveURL(edition.path + '?view=year');

    await page.goto(edition.path + '?view=month&date=2026-12-01');
    await expect(page.locator('[data-period-next]')).toBeHidden();
    await expect(page.locator('[data-period-prev]')).toBeVisible();
  });

  test(`${edition.language} header, guide dialogs and directory return`, async ({ page }) => {
    await page.clock.setFixedTime(outsidePlan);
    await page.goto(edition.path);
    await expect(page.locator('.bible-years a')).toHaveText([edition.yearTitle]);
    await expect(page.locator('.bible-years a')).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('.bible-sections a')).toHaveText([edition.guide, edition.study]);

    await page.locator('.bible-sections a', { hasText: edition.guide }).click();
    await expect(page).toHaveURL(edition.path + 'meditation-guide/');
    await expect(page.locator('h1')).toHaveText(edition.guide);
    await expect(page.locator('.bible-sections a[aria-current="page"]')).toHaveText(edition.guide);
    const methods = page.locator('details.bible-method');
    await expect(methods).toHaveCount(2);
    const first = methods.first();
    const firstStep = first.locator('.bible-step').first();
    await expect(firstStep).toBeHidden();
    await first.locator('summary').click();
    await expect(first).toHaveAttribute('open', '');
    await expect(first.locator('.bible-step')).toHaveCount(4);
    await expect(first.locator('.bible-tip')).toHaveCount(2);
    await expect(firstStep.locator('.bible-step-name')).toHaveText(edition.stepName);

    await firstStep.click();
    const dialog = page.locator('#step-lectio-divina-statio');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleName(edition.stepName);
    await expect(dialog.locator('.bible-dialog-body')).not.toBeEmpty();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(firstStep).toBeFocused();

    await firstStep.click();
    await dialog.getByRole('button', { name: edition.close }).click();
    await expect(dialog).toBeHidden();
    await expect(firstStep).toBeFocused();

    await page.goto(edition.path);
    await page.locator('.bible-directory').click();
    await expect(page).toHaveURL(edition.home + '#tools-section');
    await expect(page.locator('#tools-section')).toBeFocused();
  });

  test(`${edition.language} study resources index, book page and audio player`, async ({
    page,
  }) => {
    await page.clock.setFixedTime(outsidePlan);
    await page.goto(edition.path);
    await page.locator('.bible-sections a', { hasText: edition.study }).click();
    await expect(page).toHaveURL(edition.path + 'books/');
    await expect(page.locator('h1')).toHaveText(edition.study);
    await expect(page.locator('.bible-sections a[aria-current="page"]')).toHaveText(edition.study);
    await expect(page.locator('.bible-book-card')).toHaveCount(27);
    const matthew = page.locator('.bible-book-card[href$="books/matthew/"]');
    await expect(matthew).toContainText(edition.bookName);
    await matthew.click();
    await expect(page).toHaveURL(edition.path + 'books/matthew/');
    await expect(page.locator('h1')).toHaveText(edition.bookTitle);

    const videos = page.locator('.bible-video');
    await expect(videos).toHaveCount(2);
    await expect(videos.first()).toHaveAttribute('target', '_blank');
    await expect(videos.first()).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(videos.first()).toHaveAttribute('href', /^https:\/\/www\.youtube\.com\/watch\?v=/);

    if (edition.language === 'en') {
      await expect(page.locator('[data-audio-root]')).toHaveCount(0);
      await expect(page.locator('#audio-heading')).toHaveCount(0);
      return;
    }

    const audio = page.locator('[data-audio-root]');
    await expect(audio).toHaveCount(1);
    await expect(audio.locator('.bible-audio-title')).toHaveText(edition.audioTitle);
    await expect(audio.locator('.bible-audio-meta')).toContainText(edition.audioMeta);
    await expect(audio.locator('.bible-audio-meta')).toContainText(edition.lessonCount);
    const lessons = audio.locator('.bible-lesson');
    await expect(lessons).toHaveCount(35);
    await expect(lessons.first().locator('.bible-lesson-duration')).toHaveText(
      edition.firstDuration,
    );
    await expect(audio.locator('.bible-player-title')).toHaveText(edition.firstLesson);
    await expect(audio.locator('.bible-player-toggle')).toHaveAttribute('aria-label', edition.play);
    await expect(lessons.first()).toHaveClass(/is-active/);

    await lessons.nth(1).click();
    await expect(lessons.nth(1)).toHaveClass(/is-active/);
    await expect(lessons.nth(1)).toHaveAttribute('aria-current', 'true');
    await expect(lessons.first()).not.toHaveClass(/is-active/);
    await expect(audio.locator('.bible-player-title')).toHaveText(edition.secondLesson);
    await expect(audio.locator('audio')).toHaveAttribute(
      'src',
      'https://fungclass.fhl.net/Mt/02.mp3',
    );
    await expect(audio.locator('[data-audio-current]')).toHaveText('0:00');
    const speed = audio.locator('.bible-player-speed');
    await expect(speed).toContainText(edition.playbackSpeed);
    await expect(speed).toHaveAccessibleName(new RegExp(edition.playbackSpeed + '.1x$'));
    await speed.click();
    await expect(speed.locator('[data-audio-speed-value]')).toHaveText('1.25x');
  });
}

test('language switch keeps the current plan view query', async ({ page, baseURL }) => {
  await page.clock.setFixedTime(outsidePlan);
  await page.goto('/bible-reading/?view=month&date=2026-02-01');
  const alternate = page.locator('[data-locale-switch]');
  await expect(alternate).toHaveAttribute(
    'href',
    new URL('/en/bible-reading/?view=month&date=2026-02-01', baseURL).href,
  );
  await alternate.click();
  await expect(page).toHaveURL('/en/bible-reading/?view=month&date=2026-02-01');
  await expect(page.locator('section[data-view="month"]:visible')).toHaveAttribute(
    'data-month',
    '2026-02',
  );
  await expect(page.locator('[data-period-title]')).toHaveText('February 2026');
});

test('fits a 320px viewport across plan, guide and book pages', async ({ page }, testInfo) => {
  await page.clock.setFixedTime(outsidePlan);
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of [
    '/bible-reading/',
    '/en/bible-reading/',
    '/bible-reading/?view=month&date=2026-02-01',
    '/bible-reading/?view=week&date=2026-03-04',
    '/en/bible-reading/?view=week&date=2026-03-04',
    '/bible-reading/meditation-guide/',
    '/bible-reading/books/matthew/',
    '/en/bible-reading/books/matthew/',
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(320);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/bible-reading/?view=week&date=2026-03-04');
  await page.screenshot({ path: testInfo.outputPath('mobile-week.png'), fullPage: true });
  await page.goto('/en/bible-reading/?view=month&date=2026-02-01');
  await page.screenshot({ path: testInfo.outputPath('mobile-month-en.png'), fullPage: true });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  for (const edition of editions) {
    test(`${edition.language} keeps the year view, guide and book index readable`, async ({
      page,
    }) => {
      await page.goto(edition.path);
      await expect(page.locator('h1')).toHaveText(edition.yearTitle);
      await expect(page.locator('section[data-view="year"]')).toBeVisible();
      await expect(page.locator('[data-month-card]')).toHaveCount(12);
      await expect(page.locator('[data-controls]')).toBeHidden();
      await expect(page.locator('section[data-view="month"]:visible')).toHaveCount(0);
      await expect(page.locator('section[data-view="week"]:visible')).toHaveCount(0);

      await page.locator('.bible-sections a', { hasText: edition.guide }).click();
      await expect(page).toHaveURL(edition.path + 'meditation-guide/');
      await expect(page.locator('details.bible-method')).toHaveCount(2);
      await page.locator('details.bible-method summary').first().click();
      await expect(page.locator('details.bible-method').first()).toHaveAttribute('open', '');

      await page.locator('.bible-sections a', { hasText: edition.study }).click();
      await expect(page).toHaveURL(edition.path + 'books/');
      await expect(page.locator('.bible-book-card')).toHaveCount(27);
    });
  }
});
