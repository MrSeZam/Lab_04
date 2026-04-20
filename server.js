const http = require('node:http');
const hostname = 'localhost';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end('<h1 style="text-align: center;">Привіт, мій друже!</h1>');
});

server.listen(port, hostname, () => {
  console.log(`Сервер запущено на http://${hostname}:${port}/`);
});