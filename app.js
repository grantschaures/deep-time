const { createServer } = require('node:http')
const { readFile } = require('node:fs')
const { extname, join } = require('node:path')

const pages = new Map([
  ['/index.html', 'text/html; charset=utf-8'],
  ['/styles.css', 'text/css; charset=utf-8'],
  ['/timeline.js', 'text/javascript; charset=utf-8'],
])
const assetTypes = new Map([
  ['.svg', 'image/svg+xml'],
  ['.webp', 'image/webp'],
  ['.woff2', 'font/woff2'],
  ['.txt', 'text/plain; charset=utf-8'],
])

const server = createServer((request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff')
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end('Method not allowed')
    return
  }

  const [path] = request.url.split('?')
  const file = path === '/' ? '/index.html' : path
  // Only serve the three browser files and simple asset paths inside assets/.
  const asset = /^\/assets\/(?:[\w-]+\/)*[\w-]+\.\w+$/.test(file)
  const type = asset ? assetTypes.get(extname(file)) : pages.get(file)
  if (!type) {
    response.writeHead(404).end('Not found')
    return
  }

  readFile(join(__dirname, file), (error, data) => {
    if (error) {
      if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
        response.writeHead(404).end('Not found')
      } else {
        console.error(error)
        response.writeHead(500).end('Unable to load file')
      }
      return
    }
    response.writeHead(200, {
      'Content-Type': type,
      'Content-Length': data.length,
      'Cache-Control': asset ? 'public, max-age=3600' : 'no-cache',
    })
    response.end(data)
  })
})

const port = process.env.PORT || 3000
const hosted = process.env.PORT || process.env.NODE_ENV === 'production'
const host = hosted ? '0.0.0.0' : '127.0.0.1'
server.listen(port, host, () => {
  console.log(`Deep Time listening on ${host}:${server.address()?.port ?? port}`)
})
module.exports = server
