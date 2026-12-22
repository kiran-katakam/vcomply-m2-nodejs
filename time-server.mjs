import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? 3000);
const server = createServer((request, response) => {
  if (request.url?.split('?')[0] === '/time') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ time: new Date().toISOString() }));
  } else {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
});

server.listen(port, '127.0.0.1', () => console.log('Listening on port', server.address().port));
