const { chromium } = require('playwright');

(async () => {

  const browser = await chromium.launch({
    headless: false
  });

  const context = await browser.newContext({
    storageState: 'ebay-login.json'
  });

  const page = await context.newPage();

  await page.goto('https://www.ebay.com');

  console.log('eBayを開きました');

  await page.waitForTimeout(10000);

  await browser.close();

})();