// Card "From query to chart" (charts.webm): write a query with the autocomplete, run it, see it as a chart and zoom in
const { ui, reset, complete } = require('./ui.cjs')

const button = (page, text) => page.locator('.workspace-query-tab .btn:visible').filter({ hasText: text }).first()

module.exports.crop = { x: 350, y: 30, w: 930, h: 740 }

module.exports.setup = async ({ page, h }) => {
  const u = ui(page)
  page.setDefaultTimeout(8000)
  await reset(page)
  await u.conn('Analytics').click()
  // Makes it the schema of the new query tab
  await u.db('pagila').click()
  await h.sleep(800)
  await page.locator('[title="Open a new tab"]:visible').first().click()
  await page.locator('.workspace-query-tab .cm-content:visible').first().waitFor()
  await h.sleep(600)
  await h.moveXY(800, 420, 1)
}

module.exports.run = async ({ page, h }) => {
  await h.sleep(400)
  await h.type('SELECT payment_date::date AS day, SUM(amount) AS revenue', 22)
  await page.keyboard.press('Escape')
  await page.keyboard.press('Enter')
  await h.type('FROM ', 40)
  await complete(page, h, 'pay', 'payment')
  await page.keyboard.press('Enter')
  await h.type('GROUP BY 1 ORDER BY 1', 28)
  await page.keyboard.press('Escape')
  await h.sleep(300)
  await h.click(button(page, 'Run'), { after: 1100 })
  await h.click(button(page, 'Chart'), { after: 1600 })
  await h.click(page.locator('.chart-options .form-checkbox:visible').filter({ hasText: 'Area' }).first(), { after: 900 })
  // Ctrl + wheel zooms in
  const box = await page.locator('.workspace-query-chart canvas:visible').first().boundingBox()
  await h.moveXY(box.x + box.width / 2, box.y + box.height / 2)
  await h.sleep(600)
  await page.keyboard.down('Control')
  await h.wheel(-500, 8)
  await page.keyboard.up('Control')
  await h.sleep(700)
  await h.moveXY(box.x + box.width / 2 + 90, box.y + box.height / 2 - 20, 30)
  await h.sleep(1800)
}

module.exports.teardown = async ({ page }) => reset(page)
