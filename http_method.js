const http = require('http');

let data = '';

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/data') {
        res.statusCode = 200;
        res.end(data);
    }

    else if (req.method === 'POST' && req.url === '/data') {

        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', () => {
            data = body;
            res.statusCode = 201;
            res.end('Data received successfully: ' + data);
        });
    }

    else {
        res.statusCode = 404;
        res.end('Route not found');
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});