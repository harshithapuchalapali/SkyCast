const http = require('http');
const fs = require('fs');
const path = require('path');
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml' };
http.createServer((q, r) => {
    let f = '.' + (q.url === '/' ? '/index.html' : q.url);
    fs.readFile(f, (e, d) => {
        if (e) { r.writeHead(404); r.end('404'); return; }
        r.writeHead(200, { 'Content-Type': mime[path.extname(f)] || 'text/plain' });
        r.end(d);
    });
}).listen(3000, () => console.log('OK'));
