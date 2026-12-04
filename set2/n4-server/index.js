/*
Name: GALLANONGO, GILBERT B.
Section: IV-BSIT B
Activity: N4 - Basic HTTP Server
Date: December 4, 2026
*/

const http = require("http");

const PORT = 8000;

function createPage(title, content) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>${title}</title>
</head>
<body>
    <header>
        <p>GALLANONGO, GILBERT B. | IV-BSIT B</p>

        <nav>
            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        </nav>
    </header>

    <main>
        <h1>${title}</h1>
        ${content}
    </main>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
    const pathname = new URL(req.url, "http://localhost").pathname;

    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (pathname === "/") {
        res.writeHead(200);
        res.end(createPage(
            "Home",
            "<p>Welcome to my Node.js server.</p>"
        ));
    } else if (pathname === "/about") {
        res.writeHead(200);
        res.end(createPage(
            "About Me",
            "<p>I am Gilbert Gallanongo, a BSIT student from IV-BSIT B.</p>"
        ));
    } else if (pathname === "/contact") {
        res.writeHead(200);
        res.end(createPage(
            "Contact",
            "<p>You may contact me through our class group chat.</p>"
        ));
    } else {
        res.writeHead(404);
        res.end(createPage(
            "Page not found",
            "<p>Error 404: The requested page does not exist.</p>"
        ));
    }
});

server.listen(PORT, () => {
    console.log("GALLANONGO, GILBERT B. | IV-BSIT B");
    console.log(`Server running at http://localhost:${PORT}`);
});