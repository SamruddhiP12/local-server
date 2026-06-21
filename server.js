const http = require('http');

const server = http.createServer((req, res) => {

    console.log(req.method, req.url);

    if (req.url === '/') {

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <html>
            <body>
                <h1>Home Page</h1>
                <p>Welcome to my Node.js Server</p>
            </body>
            </html>
        `);
    }

    else if (req.url === '/about') {

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <html>
            <body>
                <h1>About Page</h1>
                <p>This is the About Page</p>
            </body>
            </html>
        `);
    }

    else {

        res.writeHead(404, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <html>
            <body>
                <h1>404 - Page Not Found</h1>
            </body>
            </html>
        `);
    }

});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});