const { chromium } = require('../node_modules/playwright');
const fs = require('fs');
const path = require('path');

const viewports = [
    // Mobile
    { name: 'mobile-320', width: 320, height: 568 },
    { name: 'mobile-360', width: 360, height: 800 },
    { name: 'mobile-375', width: 375, height: 667 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'mobile-414', width: 414, height: 896 },
    { name: 'mobile-430', width: 430, height: 932 },
    // Tablet
    { name: 'tablet-600', width: 600, height: 900 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'tablet-820', width: 820, height: 1180 },
    { name: 'tablet-1024', width: 1024, height: 768 },
    // Desktop
    { name: 'desktop-1280', width: 1280, height: 800 },
    { name: 'desktop-1366', width: 1366, height: 768 },
    { name: 'desktop-1440', width: 1440, height: 900 },
    { name: 'desktop-1920', width: 1920, height: 1080 },
];

const pages = [
    { name: 'home', url: 'http://localhost:4000/index.html' },
    { name: 'pricing', url: 'http://localhost:4000/pricing.html' },
    { name: 'projects', url: 'http://localhost:4000/projects.html' },
    { name: 'about', url: 'http://localhost:4000/about.html' },
];

const outputDir = path.join(__dirname, '../audit-screenshots');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

(async () => {
    console.log('🚀 Starting Comprehensive Responsive Audit across Viewports...');
    const browser = await chromium.launch({
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        headless: true
    });

    const results = [];

    for (const pageInfo of pages) {
        console.log(`\n📄 Auditing page: ${pageInfo.name} (${pageInfo.url})`);
        for (const vp of viewports) {
            const context = await browser.newContext({
                viewport: { width: vp.width, height: vp.height },
                deviceScaleFactor: 1
            });
            const page = await context.newPage();
            try {
                await page.goto(pageInfo.url, { waitUntil: 'domcontentloaded', timeout: 10000 });
                // Small wait for fonts/animations/icons
                await page.waitForTimeout(400);

                // Check horizontal overflow
                const overflowCheck = await page.evaluate(() => {
                    const docEl = document.documentElement;
                    const body = document.body;
                    const scrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
                    const clientWidth = docEl.clientWidth;
                    const hasHorizontalOverflow = scrollWidth > clientWidth + 1; // 1px threshold for subpixel

                    // Find elements extending past clientWidth if any
                    let offendingElements = [];
                    if (hasHorizontalOverflow) {
                        const allElements = document.querySelectorAll('*');
                        for (const el of allElements) {
                            const rect = el.getBoundingClientRect();
                            if (rect.right > clientWidth + 2) {
                                offendingElements.push({
                                    tag: el.tagName,
                                    class: el.className ? String(el.className).slice(0, 50) : '',
                                    id: el.id || '',
                                    right: Math.round(rect.right),
                                    clientWidth
                                });
                                if (offendingElements.length >= 3) break;
                            }
                        }
                    }

                    return {
                        scrollWidth,
                        clientWidth,
                        hasHorizontalOverflow,
                        offendingElements
                    };
                });

                // Take full page or viewport screenshot for selected key viewports
                const isKeyViewport = ['mobile-375', 'mobile-390', 'tablet-768', 'desktop-1440'].includes(vp.name);
                let screenshotPath = null;
                if (isKeyViewport) {
                    screenshotPath = path.join(outputDir, `${pageInfo.name}_${vp.name}.png`);
                    await page.screenshot({ path: screenshotPath, fullPage: false });
                }

                results.push({
                    page: pageInfo.name,
                    viewport: `${vp.name} (${vp.width}x${vp.height})`,
                    hasHorizontalOverflow: overflowCheck.hasHorizontalOverflow,
                    scrollWidth: overflowCheck.scrollWidth,
                    clientWidth: overflowCheck.clientWidth,
                    offenders: overflowCheck.offendingElements,
                    screenshot: screenshotPath
                });

                const status = overflowCheck.hasHorizontalOverflow ? '❌ OVERFLOW' : '✅ PASS';
                console.log(`  ${status} [${vp.name}]: client=${overflowCheck.clientWidth}px, scroll=${overflowCheck.scrollWidth}px`);
                if (overflowCheck.hasHorizontalOverflow) {
                    console.log('    Offending elements:', JSON.stringify(overflowCheck.offendingElements));
                }

            } catch (err) {
                console.error(`  ⚠️ Error on ${pageInfo.name} at ${vp.name}: ${err.message}`);
            } finally {
                await context.close();
            }
        }
    }

    await browser.close();

    console.log('\n=======================================');
    console.log('📊 AUDIT SUMMARY REPORT');
    console.log('=======================================');
    const totalChecks = results.length;
    const failedChecks = results.filter(r => r.hasHorizontalOverflow);
    console.log(`Total Viewport Tests: ${totalChecks}`);
    console.log(`Passed: ${totalChecks - failedChecks.length}`);
    console.log(`Failed: ${failedChecks.length}`);

    if (failedChecks.length > 0) {
        console.log('\nFailures details:');
        console.log(JSON.stringify(failedChecks, null, 2));
    } else {
        console.log('\n🎉 ALL VIEWPORTS PASSED WITH ZERO HORIZONTAL OVERFLOW!');
    }
})();
