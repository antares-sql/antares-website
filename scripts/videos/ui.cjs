/** Locators of the Antares UI shared by the scenes (always the first visible match: hidden workspaces stay in the DOM) */
const visible = l => l.locator('visible=true').first()
const exact = s => new RegExp(`^\\s*${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`)

const PINIA = 'document.querySelector("#app").__vue_app__.config.globalProperties.$pinia._s'

/** Closes every tab of every workspace and collapses the explorer trees, so every take starts from the same state */
const reset = page => page.evaluate(`(() => {
  const ws = ${PINIA}.get('workspaces');
  for (const w of ws.workspaces)
    for (const t of [...w.tabs]) ws.removeTab({ uid: w.uid, tab: t.uid });
  document.querySelectorAll('.workspace-explorebar-database .database-name[aria-expanded="true"]').forEach(s => s.click());
})()`)

const ui = page => ({
  /** Connection in the setting bar, by its name */
  conn: name => visible(page.locator('.settingbar-element').filter({ has: page.locator('.settingbar-element-name', { hasText: exact(name) }) })),
  /** Schema in the explorer */
  db: name => visible(page.locator('.workspace-explorebar-database .database-name').filter({ hasText: exact(name) })),
  /** Table of an expanded schema in the explorer */
  table: name => visible(page.locator('.workspace-explorebar-database .table-name').filter({ hasText: exact(name) })),
  /** Results grid */
  grid: () => visible(page.locator('.vscroll')),
  /** Element matching a selector with exactly that text (or matching a RegExp) */
  text: (sel, text) => visible(page.locator(sel).filter({ hasText: typeof text === 'string' ? exact(text) : text }))
})

/** Types a prefix, waits for the autocomplete and accepts the wanted entry (columns are suggested only after FROM) */
async function complete (page, h, prefix, wanted) {
  await h.type(prefix, 90)
  await page.locator('.cm-tooltip-autocomplete li').first().waitFor({ state: 'visible', timeout: 5000 })
  await h.sleep(650)
  const labels = (await page.locator('.cm-tooltip-autocomplete li').allInnerTexts()).map(s => s.trim().split(/\s/)[0])
  const index = labels.indexOf(wanted)
  if (index === -1) {
    // not offered: finish the word by hand
    await page.keyboard.press('Escape')
    await h.type(wanted.slice(prefix.length), 90)
    return
  }
  for (let i = 0; i < index; i++) {
    await page.keyboard.press('ArrowDown')
    await h.sleep(180)
  }
  await page.keyboard.press('Enter')
  await h.sleep(250)
}

module.exports = { ui, reset, exact, complete }
