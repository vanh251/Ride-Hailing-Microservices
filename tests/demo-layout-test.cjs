// Run with Playwright browser_run_code_unsafe against the local gateway.
async (page) => {
  await page.setViewportSize({width: 1440, height: 1000});
  await page.goto('http://localhost:8080/demo/index.html');
  await page.locator('.custom-pin').first().waitFor();
  await page.setViewportSize({width: 390, height: 844});
  await page.waitForFunction(() => {
    const map = document.getElementById('map').getBoundingClientRect();
    const pins = [...document.querySelectorAll('.custom-pin')];
    return pins.length === 5 && pins.every(pin => {
      const box = pin.getBoundingClientRect();
      return box.top >= map.top && box.bottom <= map.bottom && box.left >= map.left && box.right <= map.right;
    });
  }, null, {timeout: 5000});
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Mobile horizontal overflow');
  await page.setViewportSize({width: 730, height: 800});
  const heights = await page.locator('.sheet').evaluate(el => [el.clientHeight, el.parentElement.clientHeight]);
  if (Math.abs(heights[0] - heights[1]) > 1) throw new Error(`Tablet sidebar is capped: ${heights}`);
  await page.setViewportSize({width: 1440, height: 1000});
  return 'PASS: mobile map retains five pins, no horizontal overflow, tablet sidebar fills stage';
}
