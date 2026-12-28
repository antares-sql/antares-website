// Card "From MySQL to PostgreSQL in a few clicks" (copy.webm): the copy window, from the destination to the end of the copy
const { ui, reset } = require('./ui.cjs')
const { postgres } = require('../comparisonSchemas.cjs')

const footer = (page, text) => page.locator('.modal-footer button:visible').filter({ hasText: text }).first()

// Neutral folder: the window opens with the path of a file
const EXPORT_DIR = process.platform === 'win32' ? 'C:\\Users\\Public\\antares-demo' : '/tmp/antares-demo'

module.exports.setup = async ({ page, h }) => {
  const u = ui(page)
  page.setDefaultTimeout(8000)
  await reset(page)
  // The copy creates this schema and the teardown drops it: never one that was there
  if (postgres('SELECT nspname FROM pg_namespace').toString().split('\n').some(line => line.trim() === 'sakila'))
    throw new Error('the PostgreSQL test database already has a schema "sakila": drop it first')
  await page.evaluate((dir) => {
    document.querySelector('#app').__vue_app__.config.globalProperties.$pinia._s.get('settings').changeExportDirectory(dir)
  }, EXPORT_DIR)
  await u.conn('Sakila').click()
  await u.db('sakila').click({ button: 'right' })
  await u.text('.context-element', /^\s*Export/).click()
  await page.locator('.modal .form-radio:visible').first().waitFor()
  await h.sleep(800)
  // Only the window
  const box = await page.locator('.modal-container:visible').first().boundingBox()
  const even = n => Math.floor(n / 2) * 2
  module.exports.crop = { x: Math.ceil(box.x), y: Math.ceil(box.y), w: even(box.width - 1), h: even(box.height - 1) }
  await h.moveXY(640, 330, 1)
}

module.exports.run = async ({ page, h }) => {
  const u = ui(page)
  await h.sleep(500)
  await h.click(u.text('.modal .form-radio', /Connection/), { after: 700 })
  await h.click('.copy-target .select', { after: 600 })
  await h.click(u.text('.select__item', /Analytics/), { after: 900 })
  await h.click(page.locator('.copy-target .select:visible').nth(1), { after: 600 })
  await h.click(u.text('.select__item', /New schema/), { after: 500 })
  await h.sleep(500)
  await h.click(footer(page, 'Continue'))
  await page.locator('.differences:visible').waitFor()
  await h.sleep(1300)
  await h.click(u.text('.differences-group summary', /ENUM/), { after: 1800 })
  await h.click(footer(page, 'Copy'))
  await h.moveXY(720, 600)
  await footer(page, 'Copy').waitFor({ state: 'hidden', timeout: 60000 })
  await h.sleep(1800)
}

module.exports.teardown = async ({ page }) => {
  await page.locator('.modal-footer button:visible').filter({ hasText: 'Close' }).first().click()
  postgres('DROP SCHEMA sakila CASCADE')
}
