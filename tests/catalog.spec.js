const {test, expect} = require('@playwright/test');
const cases = require('../docs/cases.json');
const catalog = require('../docs/catalog.json');

test('compare prompts, persist a bookmark and open the correct skill', async ({page}) => {
    await page.goto('/');
    await expect(page.locator('#amount')).toHaveText(catalog.length + ' resources');
    await page.locator('#switch').click();
    await expect(page.locator('#shot')).toHaveAttribute('src', 'work-result.webp');
    await page.locator('#start').click();
    await expect(page.locator('#name')).toContainText('Microsoft 365');
    await page.reload();
    await expect(page.locator('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.locator('.save').first().click();
    await page.reload();
    await expect(page.locator('#saved')).toHaveText('Saved (1)');
    await page.locator('#saved').click();
    await expect(page.locator('article')).toHaveCount(1);
    await page.locator('#query').fill('zzzzmissing');
    await page.getByText('Reset filters').click();
    await expect(page.locator('#amount')).toHaveText(catalog.length + ' resources');
});

test('open a star-sorted selection, filter by platform and leave it', async ({page}) => {
    const picks = catalog.filter(x => x.stars).sort((a,b) => b.stars - a.stars);
    await page.goto('/#picks');
    await expect(page.locator('#amount')).toHaveText(picks.length + ' resources');
    await expect(page.locator('article h3').first()).toHaveText(picks[0].title);
    await page.locator('#host').selectOption('MCP client');
    await expect(page.locator('article')).toHaveCount(picks.filter(x => x.host === 'MCP client').length);
    await page.locator('article h3 button').first().click();
    await expect(page.locator('dialog')).toContainText('GitHub snapshot');
    await page.locator('#close').click();
    await expect(page).toHaveURL(/#picks$/);
    await page.locator('#sort').selectOption('Featured');
    await expect(page).not.toHaveURL(/#picks$/);
});

test('each decision has an explanation, a skill and one scored choice', async ({page}) => {
    await page.goto('/lab.html');
    await page.locator('#copy').click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toBe(cases[0].context + '\n\n' + cases[0].question);
    for (const [i,c] of cases.entries()) {
        await expect(page.locator('#title')).toHaveText(c.title);
        await page.locator('.answer').nth(i === 3 ? 1 - c.correct : c.correct).click();
        await expect(page.locator('.answer:disabled')).toHaveCount(2);
        await expect(page.locator('.correct span')).toHaveText(c.choices[c.correct]);
        await expect(page.locator('#why')).toHaveText(c.reason);
        await expect(page.locator('#skill')).toHaveAttribute('href', './#item-' + c.skill);
        await page.locator('#next').click();
    }
    await expect(page.locator('#score')).toHaveText('14 / 15 correct');
    await page.locator('#review button').click();
    await expect(page.locator('#title')).toHaveText(cases[3].title);
    await page.locator('#restart').click();
    await expect(page.locator('#progress')).toHaveText('0 / 15 done');
});

test('shared cases start fresh and fit narrow displays', async ({page}) => {
    const last = cases.at(-1);
    await page.goto('/lab.html#' + last.skill);
    await expect(page.locator('#title')).toHaveText(last.title);
    await page.locator('.answer').first().click();
    await page.reload();
    await expect(page.locator('#progress')).toHaveText('0 / 15 done');
    for (const width of [320,390,768,1024,1440]) {
        await page.setViewportSize({width,height:820});
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    await page.locator('.answer').first().click();
    await page.locator('#next').click();
    await expect(page.locator('#title')).toHaveText(cases[0].title);
    await page.locator('.answer').last().click();
    await page.locator('#skill').click();
    await expect(page.locator('dialog')).toBeVisible();
    await expect(page).toHaveURL(new RegExp('#item-' + cases[0].skill + '$'));
});
