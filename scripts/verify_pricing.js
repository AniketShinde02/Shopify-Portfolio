const { chromium } = require('../node_modules/playwright');

(async () => {
    const browser = await chromium.launch({
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        headless: true
    });

    console.log('📸 Taking Desktop 1440x900 Pricing Screenshot...');
    const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await desktopPage.goto('http://localhost:4000/pricing.html', { waitUntil: 'domcontentloaded' });
    await desktopPage.waitForTimeout(600);
    
    await desktopPage.screenshot({ 
        path: 'Portfolio/audit-screenshots/pricing_desktop_1440_full.png',
        fullPage: true
    });

    console.log('📱 Taking Mobile 375x812 Pricing Screenshot & Checking Overflow...');
    const mobilePage = await browser.newPage({ viewport: { width: 375, height: 812 } });
    await mobilePage.goto('http://localhost:4000/pricing.html', { waitUntil: 'domcontentloaded' });
    await mobilePage.waitForTimeout(600);

    const overflow = await mobilePage.evaluate(() => {
        return {
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
            hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
        };
    });
    console.log('Mobile 375 Overflow Check on pricing.html:', JSON.stringify(overflow));

    await mobilePage.screenshot({ 
        path: 'Portfolio/audit-screenshots/pricing_mobile_375_full.png',
        fullPage: true
    });

    await browser.close();
    console.log('✅ Pricing screenshots saved successfully!');
})();
