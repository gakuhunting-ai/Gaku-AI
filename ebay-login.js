const { chromium } = require('playwright');

(async () => {

  const browser = await chromium.launch({
    headless: false
  });

  const context = await browser.newContext();

  const page = await context.newPage();

  await page.goto('https://www.ebay.com');

  console.log('eBayを開きました');
  console.log('ログインしてください');

  await page.waitForTimeout(60000);

  await context.storageState({
    path: 'ebay-login.json'
  });

  console.log('ログイン情報を保存しました');

  await browser.close();

})();