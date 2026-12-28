// Card "Compare two schemas, get the script" (schema-comparison.webm): compare, check the data, leave out what would fail, generate the script
const { ui, reset } = require('./ui.cjs')
const comparisonSchemas = require('../comparisonSchemas.cjs')

const button = (page, text) => page.locator('.workspace-query-tab .btn:visible').filter({ hasText: text }).first()

// Above the notification of the check
module.exports.crop = { x: 350, y: 30, w: 930, h: 672 }

module.exports.setup = async ({ page, h }) => {
  const u = ui(page)
  page.setDefaultTimeout(8000)
  await reset(page)
  comparisonSchemas.create()
  await u.conn('Analytics').click()
  await page.locator('.workspace-explorebar-tools [title="Refresh"]:visible').click()
  await h.sleep(1500)
  await page.evaluate(() => {
    const workspaces = document.querySelector('#app').__vue_app__.config.globalProperties.$pinia._s.get('workspaces')
    workspaces.newTab({ uid: workspaces.selectedWorkspace, type: 'schema-diff', schema: 'shop_staging' })
  })
  await page.locator('.diff-side-target .select:visible').first().click()
  await u.text('.select__item', /Analytics/).click()
  await h.sleep(500)
  await page.locator('.diff-side-target .select:visible').nth(1).click()
  await u.text('.select__item', 'shop').click()
  await h.sleep(500)
  await h.moveXY(700, 420, 1)
}

module.exports.run = async ({ page, h }) => {
  const u = ui(page)
  await h.sleep(500)
  await h.click(button(page, 'Compare'), { after: 1300 })
  await h.click(u.text('.diff-row', /open_orders/), { after: 1600 })
  await h.click(u.text('.diff-row', /customers/), { after: 900 })
  await h.click(button(page, 'Check the data'), { after: 1900 })
  // The column that would fail stays out of the script
  await h.click(page.locator('.diff-detail:visible tr, .diff-detail:visible li').filter({ hasText: /^\s*email/ }).locator('.form-checkbox').first(), { after: 1200 })
  await h.click(button(page, 'Generate script'), { after: 1500 })
  await h.drag('.query-area-resizer', 0, 330)
  await h.moveTo(page.locator('.cm-scroller:visible').first(), { dx: 200 })
  await h.sleep(500)
  await h.wheel(330, 22)
  await h.sleep(2200)
}

module.exports.teardown = async ({ page }) => {
  await reset(page)
  comparisonSchemas.drop()
}
