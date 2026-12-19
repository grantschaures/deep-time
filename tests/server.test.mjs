import { once } from 'node:events'
import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

// Let the OS assign a port so tests can run alongside a local server.
process.env.PORT = '0'
const { default: server } = await import('../app.js')
if (!server.listening) await once(server, 'listening')
after(() => server.close())
const origin = `http://127.0.0.1:${server.address().port}`

test('the home page loads the browser bundle', async () => {
  const response = await fetch(origin)
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /^text\/html/)
  const html = await response.text()
  assert.match(html, /<script src="timeline\.js" defer>/)
  assert.equal(await (await fetch(origin + '/index.html')).text(), html)
})

test('browser files and nested assets are served with their correct types', async () => {
  for (const [file, type] of [
    ['timeline.js', 'text/javascript'],
    ['styles.css', 'text/css'],
    ['assets/mark.svg', 'image/svg+xml'],
    ['assets/fonts/newsreader.woff2', 'font/woff2'],
    ['assets/scenes/birth.webp', 'image/webp'],
    ['assets/thumbs/ai.webp', 'image/webp'],
  ]) {
    const response = await fetch(origin + '/' + file + '?v=1')
    assert.equal(response.status, 200, file)
    assert.equal(response.headers.get('content-type').split(';')[0], type)
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(file))
  }
})

test('HEAD, unsupported methods and missing or private files', async () => {
  const head = await fetch(origin, { method: 'HEAD' })
  assert.equal(head.status, 200)
  assert.ok(Number(head.headers.get('content-length')) > 0)
  assert.equal(await head.text(), '')
  assert.equal((await fetch(origin, { method: 'POST' })).status, 405)
  for (const file of ['app.js', 'package.json', 'src/main.ts', '.git/config', 'assets/absent.svg']) {
    const response = await fetch(origin + '/' + file)
    assert.equal(response.status, 404, file)
    await response.body.cancel()
  }
})
