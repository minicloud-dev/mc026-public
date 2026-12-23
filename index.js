import http from 'node:http'
const port = Number(process.env.PORT || 8080)
http.createServer((_, res) => { res.writeHead(200); res.end('v1-public\n') }).listen(port, '0.0.0.0')
