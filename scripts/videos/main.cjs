// Hero (main.webm): browse a MySQL table, turn a PostgreSQL query into a chart, check a schema comparison before its script
const { ui, reset } = require('./ui.cjs')
const comparisonSchemas = require('../comparisonSchemas.cjs')

const button = (page, text) => page.locator('.workspace-tabs .btn:visible, .workspace-query-tab .btn:visible').filter({ hasText: text }).first()

module.exports.setup = async ({ page, h }) => {
  const u = ui(page)
  page.setDefaultTimeout(8000)
  await page.evaluate(() => {
    document.querySelector('#app').__vue_app__.config.globalProperties.$pinia._s.get('settings').changeApplicationTheme('dark')
  })
  await reset(page)
  comparisonSchemas.create()

  // The comparison is already in a tab, as after a restart of the app: the video shows its result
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
  await button(page, 'Compare').click()
  await page.locator('.diff-rows:visible').first().waitFor()
  // A table in use, also because a new query tab takes the schema of the selected tab
  await u.db('pagila').click()
  await u.table('payment').dblclick()
  await u.grid().waitFor()
  await h.sleep(800)

  await u.conn('Sakila').click()
  await u.db('sakila').click()
  await h.sleep(800)
  await h.moveXY(640, 400, 1)
}

module.exports.run = async ({ page, h }) => {
  const u = ui(page)
  await h.sleep(500)
  await h.click(u.table('film'), { after: 1000 })
  await h.moveTo(u.grid(), { dy: 40 })
  await h.wheel(900, 14)
  await h.sleep(500)

  await h.click(u.conn('Analytics'), { after: 700 })
  await h.click('[title="Open a new tab"]', { after: 600 })
  await h.type('SELECT rating, COUNT(*) AS films FROM film GROUP BY rating', 28)
  await page.keyboard.press('Escape')
  await h.sleep(300)
  await h.click(button(page, 'Run'), { after: 1000 })
  await h.click(button(page, 'Chart'), { after: 2200 })

  await h.click(page.locator('.tab-item:visible').filter({ hasText: 'shop_staging' }).first(), { after: 700 })
  await h.click(u.text('.diff-row', /customers/), { after: 900 })
  await h.click(button(page, 'Check the data'), { after: 1500 })
  await h.moveXY(1060, 412)
  await h.sleep(1500)
}

module.exports.teardown = async ({ page }) => {
  await reset(page)
  comparisonSchemas.drop()
}
