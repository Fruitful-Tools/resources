import { expect, test } from './public';

const link = 'https://www.codexsinaiticus.org/en/';

const editions = [
  {
    language: 'zh-TW',
    otherLanguage: 'en',
    path: '/scribal-tradition/',
    alternate: '/en/scribal-tradition/',
    home: '/',
    title: '新約希臘文聖經的變遷',
    description:
      '探索新約希臘文聖經抄本的迷人歷史及其對現代聖經譯本的影響。了解抄本獵人、古代抄本，以及聖經文本數世紀來的演變。從昔中多夫的西奈山發現，到崔家磊在梵蒂岡的研究，揭開你手中聖經背後的故事。',
    subtitle: '課程筆記 | 傳抄與翻譯 系列講座 | 台灣聖經公會',
    dateLabel: '2025年8月16日',
    firstSection: '抄本獵人的「再發現」',
    firstDetail: '西奈山聖凱薩琳修道院的「發現」：1844、1859年',
    story: '修道士拿羊皮卷燒',
    conclusion: '反思與結語：得來不易的聖經',
    back: '返回多果數位',
  },
  {
    language: 'en',
    otherLanguage: 'zh-TW',
    path: '/en/scribal-tradition/',
    alternate: '/scribal-tradition/',
    home: '/en/',
    title: 'Transmission of the Greek New Testament',
    description:
      'Explore the story behind the Bible in your hands, from the manuscript hunters and ancient codices to the modern translations they shaped.',
    subtitle:
      'Course Notes | Transmission and Translation Lecture Series | Bible Society of Taiwan',
    dateLabel: '16 August 2025',
    firstSection: 'The Manuscript Hunters’ “Rediscovery”',
    firstDetail: 'The “Discovery” at St. Catherine’s Monastery on Mount Sinai: 1844 and 1859',
    story: 'burning parchment',
    conclusion: 'Reflection and Conclusion: A Bible Hard-Won',
    back: 'Back to Fruitful Tools',
  },
] as const;

for (const edition of editions) {
  test(`${edition.language} notes, details, external link, language switch and return`, async ({
    page,
    baseURL,
  }, testInfo) => {
    await page.goto(edition.path);
    await expect(page.locator('h1')).toHaveText(edition.title);
    await expect(page.locator('.resource-page > p').first()).toHaveText(edition.description);
    await expect(page.locator('.notes-subtitle')).toHaveText(edition.subtitle);
    await expect(page.locator('.notes-byline time')).toHaveAttribute('datetime', '2025-08-16');
    await expect(page.locator('.notes-byline time')).toHaveText(edition.dateLabel);

    await expect(page.locator('.notes-section')).toHaveCount(6);
    await expect(page.locator('details.notes-detail')).toHaveCount(13);
    await expect(page.locator('#rediscovery-heading')).toContainText(edition.firstSection);
    await expect(page.locator('.notes-conclusion h2')).toHaveText(edition.conclusion);

    const firstDetail = page.locator('details.notes-detail').first();
    await expect(firstDetail.locator('summary')).toContainText(edition.firstDetail);
    await expect(firstDetail.locator('.notes-paragraph').first()).toBeHidden();

    await firstDetail.locator('summary').click();
    await expect(firstDetail).toHaveAttribute('open', '');
    await expect(firstDetail.locator('.notes-paragraph').first()).toContainText(edition.story);
    await expect(firstDetail.locator('.notes-credit')).toHaveText('© The British Library Board');

    const summary = firstDetail.locator('summary');
    await summary.focus();
    await expect(summary).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(firstDetail).not.toHaveAttribute('open', '');
    await page.keyboard.press('Space');
    await expect(firstDetail).toHaveAttribute('open', '');

    const externalLink = page.locator(`a[href="${link}"]`);
    await expect(externalLink).toHaveCount(1);
    await expect(externalLink).toHaveAttribute('target', '_blank');
    await expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(externalLink).toContainText('codexsinaiticus.org');

    await page.screenshot({ path: testInfo.outputPath('notes.png'), fullPage: true });

    await expect(page.locator('[data-locale-switch]')).toHaveAttribute(
      'href',
      new URL(edition.alternate, baseURL).href,
    );
    await page.locator('[data-locale-switch]').click();
    await expect(page).toHaveURL(edition.alternate);
    await expect(page.locator('html')).toHaveAttribute('lang', edition.otherLanguage);

    await page.goto(edition.path);
    const back = page.locator('.notes-back');
    await expect(back).toHaveText(edition.back);
    await back.click();
    await expect(page).toHaveURL(edition.home + '#tools-section');
    await expect(page.locator('#tools-section')).toBeFocused();
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('details open and notes stay readable', async ({ page }) => {
    await page.goto('/en/scribal-tradition/');
    await expect(page.locator('h1')).toHaveText('Transmission of the Greek New Testament');
    await expect(page.locator('details.notes-detail')).toHaveCount(13);
    const detail = page.locator('details.notes-detail').first();
    await expect(detail.locator('.notes-paragraph').first()).toBeHidden();
    await detail.locator('summary').click();
    await expect(detail).toHaveAttribute('open', '');
    await expect(detail.locator('.notes-paragraph').first()).toContainText('burning parchment');
    await expect(page.locator('.notes-scholar')).toHaveCount(6);
  });
});
