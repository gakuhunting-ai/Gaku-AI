const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false
  });

  const page = await browser.newPage();

  await page.goto('https://www.google.com');

  console.log('ブラウザ起動成功！');

  await page.waitForTimeout(5000);

  await browser.close();
})();