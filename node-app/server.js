const http = require('http');
const os = require('os');

const port = process.env.PORT || 8080;
const message = process.env.MESSAGE || 'Hello from Source-to-Image';
const version = 'v1';

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`${message} | version ${version} | pod ${os.hostname()}\n`);
}).listen(port, () => console.log(`Listening on ${port}`));
