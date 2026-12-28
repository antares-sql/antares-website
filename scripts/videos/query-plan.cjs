// Card "Find out why a query is slow" (query-plan.webm): the plan, the costliest step, an index on its table, the new plan compared
const { ui, reset } = require('./ui.cjs')
const { postgres } = require('../comparisonSchemas.cjs')

const QUERY = `SELECT c.first_name, c.last_name, f.title, r.return_date
FROM rental r
JOIN customer c USING (customer_id)
JOIN inventory i USING (inventory_id)
JOIN film f USING (film_id)
WHERE r.return_date >= '2022-08-20' AND r.return_date < '2022-08-21'
ORDER BY r.return_date;`

const indexes = () => postgres('SELECT \'index:\' || indexname FROM pg_indexes WHERE schemaname = \'pagila\' AND tablename = \'rental\'')
  .toString().split('\n').map(line => line.trim()).filter(line => line.startsWith('index:')).map(line => line.slice(6))
let before = []

// The explorer is narrower than usual: the window of the indexes must not be cut
const EXPLORER = 200
module.exports.crop = { x: 70 + EXPLORER, y: 30, w: 1010, h: 740 }

// Applied when a connection is selected
const setExplorerWidth = async (page, width) => {
  await ui(page).conn('Sakila').click()
  const previous = await page.evaluate((width) => {
    const settings = document.querySelector('#app').__vue_app__.config.globalProperties.$pinia._s.get('settings')
    const previous = settings.explorebarSize
    settings.changeExplorebarSize(width)
    return previous
  }, width)
  await ui(page).conn('Analytics').click()
  return previous
}
let explorerWidth

module.exports.setup = async ({ page, h }) => {
  page.setDefaultTimeout(8000)
  await reset(page)
  before = indexes()
  explorerWidth = await setExplorerWidth(page, EXPLORER)
  await page.evaluate((content) => {
    const workspaces = document.querySelector('#app').__vue_app__.config.globalProperties.$pinia._s.get('workspaces')
    workspaces.newTab({ uid: workspaces.selectedWorkspace, type: 'query', content, schema: 'pagila' })
  }, QUERY)
  await page.locator('.workspace-query-tab .cm-content:visible').first().waitFor()
  await h.sleep(1000)
  await h.moveXY(800, 420, 1)
}

module.exports.run = async ({ page, h }) => {
  const u = ui(page)
  const explain = () => h.shortcut('CommandOrControl+Shift+E', 'Ctrl + Shift + E  ·  Explain query')
  await h.sleep(500)
  await explain()
  await page.locator('.query-plan:visible').waitFor()
  await h.sleep(1300)
  await h.click(u.text('.query-plan .btn', /Go to the costliest step/), { after: 1500 })
  await h.click(u.text('.query-plan .btn', /Indexes of/), { after: 1000 })
  await h.click(u.text('.modal .btn', /Add/), { after: 500 })
  await h.click(page.locator('.modal form input.form-input:visible').first(), { after: 100 })
  await page.keyboard.press('Control+A')
  await h.type('rental_return_date', 25)
  await h.moveTo(page.locator('.modal .fields-list .form-checkbox:visible').first())
  await h.wheel(400, 10)
  await h.sleep(300)
  await h.click(u.text('.modal .fields-list .form-checkbox', /return_date/), { after: 700 })
  await h.click(u.text('.modal-footer .btn', /Confirm/), { after: 600 })
  await h.click(u.text('.workspace-query-tab .btn', /Save/), { after: 1300 })
  await h.click(u.text('.tab-item', /SELECT c/), { after: 500 })
  await explain()
  await page.locator('.query-plan__compare:visible').waitFor()
  await h.sleep(300)
  await h.moveTo('.query-plan__compare', { dy: 26 })
  await h.sleep(2300)
}

module.exports.teardown = async ({ page }) => {
  await reset(page)
  await setExplorerWidth(page, explorerWidth)
  for (const name of indexes().filter(name => !before.includes(name)))
    postgres(`DROP INDEX pagila."${name}"`)
}
