const { chromium } = require('../node_modules/playwright');

(async () => {
    const browser = await chromium.launch({
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        headless: true
    });

    console.log('📸 Taking Desktop 1440x900 Screenshot...');
    const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await desktopPage.goto('http://localhost:4000/index.html', { waitUntil: 'domcontentloaded' });
    await desktopPage.waitForTimeout(600);
    await desktopPage.screenshot({ path: 'Portfolio/audit-screenshots/hero_restored_desktop_1440.png' });

    const templatesEl = await desktopPage.$('#templates');
    if (templatesEl) {
        await templatesEl.screenshot({ path: 'Portfolio/audit-screenshots/templates_restored_desktop_1440.png' });
    }

    console.log('📱 Taking Mobile 375x667 Screenshot & Checking Overflow...');
    const mobilePage = await browser.newPage({ viewport: { width: 375, height: 667 } });
    await mobilePage.goto('http://localhost:4000/index.html', { waitUntil: 'domcontentloaded' });
    await mobilePage.waitForTimeout(600);
    await mobilePage.screenshot({ path: 'Portfolio/audit-screenshots/hero_restored_mobile_375.png' });

    const overflow = await mobilePage.evaluate(() => {
        return {
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
            hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
        };
    });
    console.log('Mobile 375 Overflow Check:', JSON.stringify(overflow));

    const mobileTemplates = await mobilePage.$('#templates');
    if (mobileTemplates) {
        await mobileTemplates.screenshot({ path: 'Portfolio/audit-screenshots/templates_restored_mobile_375.png' });
    }

    await browser.close();
    console.log('✅ Restoration verification complete!');
})();
