const { chromium } = require('playwright');

const urls = [
  'https://sanand0.github.io/tdsdata/js_table/?seed=27',
  'https://sanand0.github.io/tdsdata/js_table/?seed=28',
  'https://sanand0.github.io/tdsdata/js_table/?seed=29',
  'https://sanand0.github.io/tdsdata/js_table/?seed=30',
  'https://sanand0.github.io/tdsdata/js_table/?seed=31',
  'https://sanand0.github.io/tdsdata/js_table/?seed=32',
  'https://sanand0.github.io/tdsdata/js_table/?seed=33',
  'https://sanand0.github.io/tdsdata/js_table/?seed=34',
  'https://sanand0.github.io/tdsdata/js_table/?seed=35',
  'https://sanand0.github.io/tdsdata/js_table/?seed=36',
];

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let grandTotal = 0;

  for (const url of urls) {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForSelector('table');
    await page.waitForTimeout(2000);

    const sum = await page.evaluate(() => {
      let total = 0;
      document.querySelectorAll('table td').forEach(td => {
        const num = Number(td.innerText.trim());
        if (!isNaN(num) && td.innerText.trim() !== '') total += num;
      });
      return total;
    });

    console.log(`Seed ${url.split('=')[1]} → ${sum}`);
    grandTotal += sum;
  }

  console.log(`GRAND TOTAL: ${grandTotal}`);
  await browser.close();
}

main();
