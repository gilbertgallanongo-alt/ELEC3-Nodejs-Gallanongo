/*
Name: GALLANONGO, GILBERT B.
Section: IV-BSIT B
Activity: N6 - Middleware and API Testing
Date: December 4, 2026
*/
 
const http = require("http");
 
const PORT = 8002;
 
const students = [
    { id: 1, name: "Gilbert Gallanongo", section: "IV-BSIT B" },
    { id: 2, name: "Juan Cruz", section: "IV-BSIT B" },
    { id: 3, name: "Maria Santos", section: "IV-BSIT B" }
];
 
let nextId = 4;
 
// The logger runs before the route handler.
function logger(req, res, next) {
    console.log(
        `[${new Date().toISOString()}] ${req.method} ${req.url}`
    );
 
    next();
}
 
// Set the response header once before routing.
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    next();
}
 
function sendJson(res, status, data) {
    res.writeHead(status);
    res.end(JSON.stringify(data));
}
 
async function readJson(req) {
    let body = "";
 
    for await (const chunk of req) {
        body += chunk.toString();
    }
 
    try {
        const data = JSON.parse(body);
 
        if (data === null || typeof data !== "object" || Array.isArray(data)) {
            throw new Error();
        }
 
        return data;
    } catch {
        throw new Error("Send a valid JSON object.");
    }
}
 
function validateStudent(data) {
    if (typeof data.name !== "string" || !data.name.trim()) {
        return "Name is required.";
    }
 
    if (typeof data.section !== "string" || !data.section.trim()) {
        return "Section is required.";
    }
 
    return null;
}
 
async function handleRequest(req, res) {
    const pathname = new URL(req.url, "http://localhost").pathname;
    const collectionRoute = pathname === "/api/students";
    const match = pathname.match(/^\/api\/students\/([1-9]\d*)$/);
    const id = match ? Number(match[1]) : null;
 
    if (req.method === "GET" && collectionRoute) {
        return sendJson(res, 200, students);
    }
 
    if (req.method === "GET" && match) {
        const student = students.find((item) => item.id === id);
 
        if (!student) {
            return sendJson(res, 404, { message: "Student not found." });
        }
 
        return sendJson(res, 200, student);
    }
 
    if (
        (req.method === "POST" && collectionRoute) ||
        (req.method === "PUT" && match)
    ) {
        const existingStudent = students.find((item) => item.id === id);
 
        if (req.method === "PUT" && !existingStudent) {
            return sendJson(res, 404, { message: "Student not found." });
        }
 
        let data;
 
        try {
            data = await readJson(req);
        } catch (error) {
            return sendJson(res, 400, { message: error.message });
        }
 
        const validationError = validateStudent(data);
 
        if (validationError) {
            return sendJson(res, 400, { message: validationError });
        }
 
        if (req.method === "POST") {
            const student = {
                id: nextId++,
                name: data.name.trim(),
                section: data.section.trim()
            };
 
            students.push(student);
            return sendJson(res, 201, student);
        }
 
        existingStudent.name = data.name.trim();
        existingStudent.section = data.section.trim();
 
        return sendJson(res, 200, existingStudent);
    }
 
    if (req.method === "DELETE" && match) {
        const index = students.findIndex((item) => item.id === id);
 
        if (index === -1) {
            return sendJson(res, 404, { message: "Student not found." });
        }
 
        const [student] = students.splice(index, 1);
 
        return sendJson(res, 200, {
            message: "Student deleted.",
            student
        });
    }
 
    if (collectionRoute || match) {
        return sendJson(res, 405, { message: "Method not allowed." });
    }
 
    return sendJson(res, 404, { message: "Endpoint not found." });
}
 
const server = http.createServer((req, res) => {
    logger(req, res, () => {
        jsonMiddleware(req, res, () => {
            handleRequest(req, res).catch((error) => {
                console.error(error.message);
 
                if (!res.writableEnded) {
                    sendJson(res, 500, { message: "Internal server error." });
                }
            });
        });
    });
});
 
server.listen(PORT, () => {
    console.log("GALLANONGO, GILBERT B. | IV-BSIT B");
    console.log(`Students API: http://localhost:${PORT}/api/students`);
});