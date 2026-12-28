/**
 * Takes the screenshots of the guides (public/images/docs/*.webp) from the running Antares app.
 *
 *   node scripts/screenshots/capture.cjs            # all of them
 *   node scripts/screenshots/capture.cjs chart plan # only the ones whose name contains one of the words
 *
 * The app must be running through antares/scripts/appDriver.js on a fresh profile, with the docker test databases
 * and their samples (see "Screenshots of the guides" in AGENTS.md). The connections of the profile are REPLACED.
 *
 * Env: ANTARES_DIR (default ../antares: playwright-core and the sample files), ANTARES_DRIVER_PORT (default 9339).
 */
const fs = require('fs')
const os = require('os')
const path = require('path')
const { execFileSync } = require('child_process')
const { ui } = require('../videos/ui.cjs')

const ANTARES = process.env.ANTARES_DIR || path.resolve(__dirname, '../../../antares')
const { chromium } = require(path.join(ANTARES, 'node_modules/playwright-core'))
const PORT = +(process.env.ANTARES_DRIVER_PORT || 9339)
const OUT = path.resolve(__dirname, '../../public/images/docs')
const SIZE = { width: 1280, height: 800 }
// Pixels per CSS pixel: sharp when enlarged
const SCALE = 1.5

// Paths are visible in some screenshots: a neutral folder, not one with the account name
const DEMO_DIR = process.platform === 'win32' ? 'C:\\Users\\Public\\antares-demo' : path.join(os.tmpdir(), 'antares-demo')
const demo = file => path.join(DEMO_DIR, file)

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const docker = (...args) => execFileSync('docker', ['exec', ...args], { stdio: 'pipe', maxBuffer: 1024 ** 3 })
const postgres = sql => docker('antares-test-postgres-1', 'psql', '-U', 'postgres', '-d', 'antares_test', '-c', sql)
const mariadb = sql => docker('antares-test-mariadb-1', 'mariadb', '-uroot', '-pantares', '-e', sql)

/** The connections on screen. `form`: example addresses for the connection settings, never connected */
const CONNECTIONS = [
  { name: 'Sakila', client: 'mysql', port: 33306, user: 'root', form: { host: 'db.example.com', port: 3306, user: 'app' } },
  { name: 'Shop', client: 'maria', port: 33307, user: 'root', form: { host: '127.0.0.1', port: 3306, user: 'shop', ssh: true, sshHost: 'bastion.example.com', sshUser: 'deploy', sshPort: 22, sshKey: '~/.ssh/id_ed25519', ai: { preset: 'custom', dataAccess: 'structureOnly' } } },
  { name: 'Analytics', client: 'pg', port: 55432, user: 'postgres', database: 'antares_test', form: { host: 'analytics.example.com', port: 5432, user: 'analyst', database: 'analytics', ssl: true, ca: '/certs/ca.pem' } },
  // Only its settings are shown: the bar on the left has room for six connections
  { name: 'Northwind', client: 'mssql', port: 31433, user: 'sa', password: 'Antares_Test1!', database: 'Northwind', form: { host: 'northwind.example.com', port: 1433, user: 'sa', database: 'Northwind' } },
  { name: 'Bookshop', client: 'firebird', port: 33050, user: 'SYSDBA', database: '/var/lib/firebird/data/samples.fdb', form: { host: 'books.example.com', port: 3050, user: 'SYSDBA', database: '/data/bookshop.fdb' } },
  { name: 'Chinook', client: 'sqlite', databasePath: demo('chinook.db'), form: {} },
  { name: 'Sales', client: 'duckdb', databasePath: demo('showcase.duckdb'), form: {} }
]

const connectionsOf = phase => CONNECTIONS.filter(c => phase === 'form' || c.name !== 'Northwind').map(({ form, ...connection }) => ({
  ask: false, readonly: false, singleConnectionMode: false, showTableSize: false,
  ssl: false, cert: '', key: '', ca: '', ciphers: '', untrustedConnection: false,
  ssh: false, sshHost: '', sshUser: '', sshPass: '', sshPassphrase: null, sshKey: '', sshPort: 22, sshKeepAliveInterval: 60,
  host: '127.0.0.1', password: 'antares',
  ...connection,
  ...(phase === 'form' ? form : {}),
  uid: `C${phase.toUpperCase()}${connection.client.toUpperCase()}`
}))

async function main () {
  const wanted = process.argv.slice(2)
  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${PORT}`)
  const page = browser.contexts().flatMap(c => c.pages()).find(p => !p.url().startsWith('devtools'))
  page.setDefaultTimeout(4000)
  const cdp = await page.context().newCDPSession(page)
  const u = ui(page)
  const first = selector => page.locator(selector).locator('visible=true').first()
  const text = (selector, value) => u.text(selector, value)

  /** Calls fn(stores, arg) in the app, with its Pinia stores */
  const withStores = (fn, arg) => page.evaluate(([source, arg]) => {
    const stores = document.querySelector('#app').__vue_app__.config.globalProperties.$pinia._s
    return new Function('stores', 'arg', `return (${source})(stores, arg)`)(stores, arg)
  }, [fn.toString(), arg])

  /** Saves the window, or the area of the first visible match of `selector` (at least `minWidth` wide, with it in the middle), as WebP */
  const shot = async (name, selector, { minWidth = 0, margin = 0 } = {}) => {
    // Nothing hovered or fading
    await page.mouse.move(SIZE.width / 2, 4)
    await sleep(500)
    let clip = { x: 0, y: 0, ...SIZE }
    if (selector) {
      const box = await first(selector).boundingBox()
      const width = Math.max(minWidth, box.width + margin * 2)
      clip = { x: box.x - (width - box.width) / 2, y: box.y - margin, width, height: box.height + margin * 2 }
    }
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'webp', quality: 82, clip: { ...clip, scale: SCALE } })
    fs.writeFileSync(path.join(OUT, `${name}.webp`), Buffer.from(data, 'base64'))
    console.log(`${name}.webp ${Math.round(clip.width * SCALE)}x${Math.round(clip.height * SCALE)}, ${(data.length * 0.75 / 1024).toFixed(0)} KiB`)
  }

  const formShot = name => shot(name, '.connection-panel', { minWidth: 860, margin: 28 })

  const setConnections = phase => withStores((stores, connections) => {
    const store = stores.get('connections')
    store.$patch({
      connections,
      connectionsOrder: connections.map(c => ({ isFolder: false, uid: c.uid, client: c.client, icon: null, name: null }))
    })
    stores.get('workspaces').selectWorkspace(connections[0].uid)
  }, connectionsOf(phase))

  const select = async (name) => {
    await u.conn(name).click()
    await sleep(400)
  }
  /** Selects a connection, connected and without tabs; only `schema` is expanded */
  const connect = async (name, schema) => {
    await select(name)
    const connectButton = first('#connection-connect')
    if (await connectButton.isVisible()) {
      await connectButton.click()
      await first('.workspace-explorebar-database').waitFor()
      await sleep(800)
    }
    await withStores((stores) => {
      const workspaces = stores.get('workspaces')
      const workspace = workspaces.workspaces.find(w => w.uid === workspaces.selectedWorkspace)
      for (const tab of [...workspace.tabs]) workspaces.removeTab({ uid: workspace.uid, tab: tab.uid })
    })
    for (const open of await page.locator('.workspace-explorebar-database .database-name[aria-expanded="true"]:visible').all()) await open.click()
    if (schema) await u.db(schema).click()
    await sleep(700)
  }
  /** Opens a query tab with this SQL */
  const queryTab = async (content, schema) => {
    await withStores((stores, tab) => {
      const workspaces = stores.get('workspaces')
      workspaces.newTab({ uid: workspaces.selectedWorkspace, type: 'query', ...tab })
    }, { content, schema })
    await first('.workspace-query-tab .cm-content, .workspace-query-tab .editor').waitFor()
    await sleep(700)
  }
  /** Runs the query of the open tab */
  const run = async () => {
    await first('.workspace-query-tab .btn:has-text("Run")').click()
    await first('.result-view').waitFor()
    await sleep(500)
  }
  /** Clicks the menu item with this shortcut: shortcuts are native accelerators, synthetic keys never reach them */
  const shortcut = async (accelerator) => {
    await page.evaluate((accelerator) => {
      const find = items => items.reduce((found, item) => found || (item.accelerator === accelerator ? item : item.submenu && find(item.submenu.items)), null)
      find(require('@electron/remote').Menu.getApplicationMenu().items).click()
    }, accelerator)
    await sleep(1200)
  }
  const tab = async label => (await text('.connection-panel .tab-link', new RegExp(label)).click(), await sleep(300))
  const closeModal = async () => {
    await page.keyboard.press('Escape')
    await sleep(500)
  }
  /** The file the next native file dialog answers with */
  const answerFileDialog = file => page.evaluate(([file, dir]) => {
    const { ipcRenderer } = require('electron')
    ipcRenderer.__original ??= ipcRenderer.invoke.bind(ipcRenderer)
    ipcRenderer.invoke = (channel, ...args) => {
      if (channel === 'get-download-dir-path') return Promise.resolve(dir)
      if (channel === 'show-open-dialog') return Promise.resolve({ canceled: false, filePaths: [file] })
      return ipcRenderer.__original(channel, ...args)
    }
  }, [file, DEMO_DIR])

  const chartQuery = `SELECT c.name AS category, COUNT(*) AS rentals
FROM rental r
JOIN inventory i USING (inventory_id)
JOIN film_category fc USING (film_id)
JOIN category c USING (category_id)
GROUP BY c.name
ORDER BY rentals DESC;`
  const seriesQuery = `SELECT payment_date::date AS day, 'Store ' || s.store_id AS store, SUM(amount) AS revenue
FROM payment
JOIN staff s USING (staff_id)
WHERE payment_date >= '2022-05-01' AND payment_date < '2022-06-01'
GROUP BY 1, 2
ORDER BY 1;`
  const planQuery = `SELECT c.first_name, c.last_name, f.title, r.return_date
FROM rental r
JOIN customer c USING (customer_id)
JOIN inventory i USING (inventory_id)
JOIN film f USING (film_id)
WHERE r.return_date >= '2022-08-20' AND r.return_date < '2022-08-21'
ORDER BY r.return_date;`

  /** The copy of a MySQL schema to a new one of PostgreSQL: nothing is written until "Copy" is pressed */
  const openCopy = async () => {
    await connect('Sakila')
    await u.db('sakila').click({ button: 'right' })
    await text('.context-element', /^\s*Export/).click()
    await text('.modal .form-radio', /Connection/).click()
    await first('.copy-target .select').click()
    await text('.select__item', /Analytics/).click()
    await text('.copy-target', /Destination schema/).waitFor()
    await sleep(800)
  }

  /** Two versions of the same schema: the rows of the destination have what stops a script or loses something */
  const comparisonDemo = async (action) => {
    const drop = 'DROP SCHEMA IF EXISTS shop_staging CASCADE; DROP SCHEMA IF EXISTS shop CASCADE;'
    postgres(`${drop}
      CREATE SCHEMA shop_staging; CREATE SCHEMA shop;
      CREATE TABLE shop.customers (id serial PRIMARY KEY, name varchar(120) NOT NULL, email varchar(255), notes text);
      CREATE TABLE shop.products (id serial PRIMARY KEY, name varchar(200) NOT NULL, price numeric(10,2) NOT NULL);
      CREATE TABLE shop.orders (id serial PRIMARY KEY, customer_id int NOT NULL REFERENCES shop.customers (id), status varchar(20) NOT NULL, total numeric(10,2) NOT NULL);
      CREATE TABLE shop.old_carts (id serial PRIMARY KEY, customer_id int, created timestamp);
      CREATE VIEW shop.open_orders AS SELECT id, customer_id, total FROM shop.orders WHERE status = 'open';
      INSERT INTO shop.customers (name, email) SELECT 'Customer ' || n, CASE WHEN n > 3 THEN 'customer' || n || '@example.com' END FROM generate_series(1, 200) n;
      CREATE TABLE shop_staging.customers (id serial PRIMARY KEY, name varchar(120) NOT NULL, email varchar(255) NOT NULL, notes text, phone varchar(30), CONSTRAINT customers_email UNIQUE (email));
      CREATE TABLE shop_staging.products (id serial PRIMARY KEY, name varchar(200) NOT NULL, price numeric(10,2) NOT NULL);
      CREATE TABLE shop_staging.orders (id serial PRIMARY KEY, customer_id int NOT NULL REFERENCES shop_staging.customers (id), status varchar(20) NOT NULL, total numeric(10,2) NOT NULL, coupon_id int);
      CREATE TABLE shop_staging.coupons (id serial PRIMARY KEY, code varchar(20) NOT NULL UNIQUE, discount numeric(5,2) NOT NULL);
      CREATE INDEX orders_status ON shop_staging.orders (status);
      CREATE VIEW shop_staging.open_orders AS SELECT id, customer_id, total, coupon_id FROM shop_staging.orders WHERE status = 'open';`)
    try {
      await connect('Analytics')
      await first('.workspace-explorebar-tools [title="Refresh"]').click()
      await sleep(1000)
      await withStores((stores) => {
        const workspaces = stores.get('workspaces')
        const uid = workspaces.selectedWorkspace
        workspaces.newTab({ uid, type: 'schema-diff', schema: 'shop_staging' })
      })
      await first('.diff-side-target .select').click()
      await text('.select__item', /Analytics/).click()
      await sleep(400)
      await page.locator('.diff-side-target .select:visible').nth(1).click()
      await text('.select__item', 'shop').click()
      await text('.workspace-query-tab .btn', /Compare/).click()
      await first('.diff-rows').waitFor()
      await sleep(800)
      await action()
    }
    finally {
      postgres(drop)
    }
  }

  /** One entry per screenshot, in this order: first the connection settings, then the connected app */
  const shots = {
    form: {
      'connection-mysql': async name => (await select('Sakila'), await formShot(name)),
      'connection-postgresql': async name => (await select('Analytics'), await formShot(name)),
      'connection-sqlserver': async name => (await select('Northwind'), await formShot(name)),
      'connection-firebird': async name => (await select('Bookshop'), await formShot(name)),
      'connection-sqlite': async name => (await select('Chinook'), await formShot(name)),
      'connection-ssh': async name => (await select('Shop'), await tab('SSH'), await formShot(name)),
      'connection-ssl': async name => (await select('Analytics'), await tab('SSL'), await formShot(name)),
      'ai-connection': async name => (await select('Shop'), await tab('AI'), await formShot(name)),
      'ai-settings': async (name) => {
        await withStores((stores) => {
          stores.get('settings').saveAiAgents([
            { id: 'demo-ollama', name: 'Ollama', command: '', args: [], env: {}, kind: 'ollama', endpoint: 'http://127.0.0.1:11434', model: 'qwen3:8b' },
            { id: 'claude', name: 'Claude', command: 'claude-agent-acp', args: [], env: {}, preset: 'claude' }
          ])
          stores.get('settings').changeAiAgent('demo-ollama')
          stores.get('application').showSettingModal('ai')
        })
        await sleep(800)
        await shot(name, '.modal-container')
        await closeModal()
      }
    },
    live: {
      'new-connection': async (name) => {
        await first('.settingbar-element [title="Add connection"], [title="Add connection"], [aria-label="Add connection"]').click()
        await sleep(600)
        await first('.connection-panel .form-select').click()
        await sleep(400)
        await shot(name)
        await closeModal()
      },
      'main-window': async (name) => {
        await connect('Sakila', 'sakila')
        await u.table('film').dblclick()
        await u.grid().waitFor()
        await sleep(1000)
        await shot(name)
      },
      'duckdb-file': async (name) => {
        await connect('Sales', 'main')
        await queryTab(`SELECT category, COUNT(*) AS products, ROUND(AVG(price), 2) AS avg_price\nFROM '${demo('products.csv')}'\nGROUP BY category\nORDER BY products DESC;`)
        await run()
        await shot(name)
      },
      'export-schema': async (name) => {
        await answerFileDialog(demo('sakila.sql'))
        await connect('Sakila')
        await u.db('sakila').click({ button: 'right' })
        await text('.context-element', /^\s*Export/).click()
        await sleep(1500)
        await shot(name, '.modal-container')
        await text('.modal-footer button', /Close/).click()
      },
      'copy-target': async (name) => {
        await openCopy()
        await shot(name, '.modal-container')
        await closeModal()
      },
      'copy-differences': async (name) => {
        await openCopy()
        await text('.modal-footer button', /Continue/).click()
        await first('.differences').waitFor()
        await text('.differences-group summary', /ENUM/).click()
        await shot(name, '.modal-container')
        await closeModal()
      },
      'copy-new-file': async (name) => {
        await withStores((stores, folder) => stores.get('settings').changeExportDirectory(folder), DEMO_DIR)
        await connect('Sakila')
        await u.db('sakila').click({ button: 'right' })
        await text('.context-element', /^\s*Export/).click()
        await text('.modal .form-radio', /Connection/).click()
        await first('.copy-target .select').click()
        await text('.select__item', /New DuckDB file/).click()
        await text('.copy-target', /File path/).waitFor()
        await sleep(800)
        await shot(name, '.modal-container')
        await closeModal()
      },
      'export-convert': async (name) => {
        await connect('Sakila')
        await u.db('sakila').click({ button: 'right' })
        await text('.context-element', /^\s*Export/).click()
        await first('.export-file .select').click()
        await text('.select__item', /SQL Server/).click()
        await sleep(800)
        await shot(name, '.modal-container')
        await closeModal()
      },
      'import-schema': async (name) => {
        mariadb('DROP DATABASE IF EXISTS sakila_copy; CREATE DATABASE sakila_copy;')
        try {
          fs.writeFileSync(demo('sakila.sql'), docker('antares-test-mariadb-1', 'mariadb-dump', '-uroot', '-pantares', 'sakila'))
          await answerFileDialog(demo('sakila.sql'))
          await connect('Shop')
          await first('.workspace-explorebar-tools [title="Refresh"]').click()
          await u.db('sakila_copy').click({ button: 'right' })
          await text('.context-element', /^\s*Import SQL/).click()
          await page.locator('.modal .progress-status:has-text("Completed")').first().waitFor({ timeout: 60000 })
          await shot(name, '.modal-container', { margin: 60 })
          await text('.modal-footer button', /Close/).click()
        }
        finally {
          mariadb('DROP DATABASE IF EXISTS sakila_copy;')
        }
      },
      'insert-rows': async (name) => {
        await connect('Analytics', 'pagila')
        await u.table('customer').dblclick()
        await first('.btn:has-text("Insert rows")').click()
        await sleep(800)
        await shot(name)
        await closeModal()
      },
      'fake-data': async (name) => {
        await connect('Analytics', 'pagila')
        await u.table('customer').dblclick()
        await first('.btn:has-text("Insert rows")').click()
        await first('.insert-rows .btn:has-text("Fill with fake data")').click()
        await first('.insert-rows__preview-toggle').click()
        await sleep(1200)
        await shot(name, '.modal-container')
        await closeModal()
      },
      'import-file': async (name) => {
        await answerFileDialog(demo('customers.csv'))
        await connect('Analytics', 'pagila')
        await u.table('customer').click({ button: 'right' })
        await text('.context-element', /^\s*Import/).click()
        await first('.insert-rows__file').waitFor()
        await sleep(1200)
        await shot(name, '.modal-container')
        await closeModal()
      },
      'table-from-file': async (name) => {
        await answerFileDialog(demo('products.csv'))
        await connect('Analytics', 'public')
        await u.db('public').click({ button: 'right' })
        await text('.context-element', /^\s*Add/).hover()
        await text('.context-element', /^\s*Table from file/).click()
        await first('.table-file__grid').waitFor()
        await sleep(800)
        await shot(name, '.modal-container')
        await closeModal()
      },
      'schema-comparison': name => comparisonDemo(async () => {
        await text('.diff-row', /open_orders/).click()
        await sleep(800)
        await shot(name)
      }),
      'schema-check': name => comparisonDemo(async () => {
        await text('.workspace-query-tab .btn', /Check the data/).click()
        await sleep(2500)
        await text('.diff-row', /customers/).click()
        await sleep(500)
        await shot(name)
      }),
      'table-changes': async (name) => {
        await connect('Sakila', 'sakila')
        await u.table('customer').dblclick()
        await u.grid().waitFor()
        await sleep(1000)
        for (const [row, value] of [[0, 'Maria'], [2, 'Lynda']]) {
          await page.locator('.vscroll:visible .tbody .tr').nth(row).locator('.td').nth(2).dblclick()
          await page.keyboard.press('Control+A')
          await page.keyboard.type(value)
          await page.keyboard.press('Enter')
          await sleep(400)
        }
        await first('.row-changes-bar').waitFor()
        await shot(name)
        await text('.row-changes-bar .btn', /Discard/).click()
      },
      'chart-bar': async (name) => {
        await connect('Analytics', 'pagila')
        await queryTab(chartQuery, 'pagila')
        await run()
        await text('.result-view .btn', /Chart/).click()
        await sleep(1500)
        await shot(name)
      },
      'chart-export': async (name) => {
        await connect('Analytics', 'pagila')
        await queryTab(chartQuery, 'pagila')
        await run()
        await text('.result-view .btn', /Chart/).click()
        await sleep(1500)
        await first('.workspace-query-info .btn:has-text("Export"), .btn:has-text("Export")').click()
        await sleep(300)
        await shot(name)
        await closeModal()
      },
      'chart-series': async (name) => {
        await connect('Analytics', 'pagila')
        await queryTab(seriesQuery, 'pagila')
        await run()
        await text('.result-view .btn', /Chart/).click()
        await sleep(1000)
        await shot(name)
      },
      'query-plan': async (name) => {
        await connect('Analytics', 'pagila')
        await queryTab(planQuery, 'pagila')
        await shortcut('CommandOrControl+Shift+E')
        await first('.query-plan').waitFor()
        await text('.query-plan .btn', /Go to the costliest step/).click()
        await sleep(800)
        await shot(name)
      },
      'plan-compare': async (name) => {
        await connect('Analytics', 'pagila')
        await queryTab(planQuery, 'pagila')
        await shortcut('CommandOrControl+Shift+E')
        await first('.query-plan').waitFor()
        postgres('CREATE INDEX demo_return_date ON pagila.rental (return_date)')
        try {
          await shortcut('CommandOrControl+Shift+E')
          await first('.query-plan__compare').waitFor()
          await shot(name)
        }
        finally {
          postgres('DROP INDEX pagila.demo_return_date')
        }
      }
    }
  }

  fs.mkdirSync(OUT, { recursive: true })
  fs.mkdirSync(DEMO_DIR, { recursive: true })
  const samples = path.join(ANTARES, 'docker/samples')
  for (const file of ['sqlite/chinook.db', 'duckdb/showcase.duckdb', 'duckdb/files/products.csv'])
    if (!fs.existsSync(demo(path.basename(file)))) fs.copyFileSync(path.join(samples, file), demo(path.basename(file)))
  fs.writeFileSync(demo('customers.csv'), 'First Name,Last Name,E-mail,Store ID,Address ID,Loyalty tier\n' +
    'Anna,Garcia,anna.garcia@example.com,1,12,gold\nMarek,Novak,marek.novak@example.com,2,48,silver\nLucie,Martin,lucie.martin@example.com,1,77,gold\n')

  await page.evaluate(({ width, height }) => {
    const w = require('@electron/remote').getCurrentWindow()
    w.unmaximize()
    w.setContentSize(width, height)
  }, SIZE)

  let failed = 0
  for (const phase of ['form', 'live']) {
    const names = Object.keys(shots[phase]).filter(name => !wanted.length || wanted.some(word => name.includes(word)))
    if (!names.length) continue
    await setConnections(phase)
    await sleep(600)
    for (const name of names) {
      try {
        await shots[phase][name](name)
      }
      catch (err) {
        failed++
        console.error(`${name}: ${err.message.split('\n').slice(0, 3).join(' ')}`)
        await page.screenshot({ path: path.join(os.tmpdir(), `antares-shot-failed-${name}.png`) })
        await closeModal().catch(() => {})
      }
    }
  }
  return failed
}

main().then(failed => process.exit(failed ? 1 : 0), (err) => {
  console.error(err)
  process.exit(1)
})
