# ELEC 3 - Node.js Programming

**Student:** GALLANONGO, GILBERT B.

**Section:** IV-BSIT B

**Submission branch:** `set-1`

## Set 1 activities

| Activity | Folder | Description |
| --- | --- | --- |
| N1: Project Setup | [n1-setup](set1/n1-setup/) | npm project, dependencies, and student information output |
| N2: Modular Calculator | [n2-calculator](set1/n2-calculator/) | Separate operations and result formatter modules |
| N3: File Manager | [n3-file-manager](set1/n3-file-manager/) | Create, read, update, delete, and list text files |

## Installation and execution

Install Node.js and npm. Run the commands below from the repository root unless a `cd` command is shown.

### N1: Project Setup

```sh
cd set1/n1-setup
npm ci
npm start
```

Optional development mode: `npm run dev` (stop with Ctrl+C). Return to the root with `cd ../..`.

[N1 written answers (PDF)](set1/n1-setup/N1_answers.pdf)

![Screenshot](set1/n1-setup/screenshots/03-n1-start.png)

### N2: Modular Calculator

No dependency installation is required; this activity uses local modules and Node.js's built-in `os` module.

```sh
node set1/n2-calculator/index.js add 10 5
node set1/n2-calculator/index.js subtract 10 5
node set1/n2-calculator/index.js multiply 10 5
node set1/n2-calculator/index.js divide 10 5
node set1/n2-calculator/index.js average 10 20 30
```

The first four operations require exactly two numbers; `average` accepts one or more. Invalid input and division by zero print an error and exit with status 1.

![Screenshot](set1/n2-calculator/screenshots/04-n2-operations.png)

### N3: File Manager

No dependency installation is required; this activity uses Node.js's built-in `fs` and `path` modules. Files are stored in `set1/n3-file-manager/files/`.

```sh
node set1/n3-file-manager/index.js create submission-demo.txt "Hello Node.js"
node set1/n3-file-manager/index.js read submission-demo.txt
node set1/n3-file-manager/index.js update submission-demo.txt " - appended content"
node set1/n3-file-manager/index.js list
node set1/n3-file-manager/index.js delete submission-demo.txt
```

The `update` command appends text to existing content. Use a new demo filename to preserve existing examples.

![Screenshot](set1/n3-file-manager/screenshots/08-n3-list.png)

Append verification in the VS Code terminal:

![Screenshot](set1/n3-file-manager/screenshots/07-n3-update.png)

## Repository notes

Each activity has its own `screenshots/` directory. npm dependencies are installed locally and excluded by the root `.gitignore`, along with `.env` and OS junk files. The original 10 commits are retained unchanged; submission documentation and cleanup are added in a new commit.

## Set 2 Activities

Submission branch: `set-2`

| Activity | Folder | Description |
| --- | --- | --- |
| N4 | [HTTP Server](set2/n4-server/) | Home, about, contact, and 404 routes |
| N5 | [REST API](set2/n5-api/) | Students API with CRUD operations |
| N6 | [Middleware](set2/n6-middleware/) | Logger and JSON middleware with API tests |

### Run N4

```sh
node set2/n4-server/index.js
```

Open [http://localhost:8000](http://localhost:8000).

![N4](set2/n4-server/screenshots/01-home.png)

### Run N5

```sh
node set2/n5-api/index.js
```

API: [http://localhost:8001/api/students](http://localhost:8001/api/students)

![N5](set2/n5-api/screenshots/01-get-all.png)

### Run N6

```sh
node set2/n6-middleware/index.js
```

API: [http://localhost:8002/api/students](http://localhost:8002/api/students)

![N6](set2/n6-middleware/screenshots/01-get-all.png)

Use Postman or Thunder Client for API requests.

N5 and N6 data resets when the server restarts.

Stop each server using Ctrl+C.

### Additional API examples and middleware evidence


Run each server in a separate terminal from the repository root. These activities use Node.js built-in modules and need no additional dependencies.

| Activity | Run | Base URL |
| --- | --- | --- |
| N4: Basic HTTP Server | `node set2/n4-server/index.js` | http://localhost:8000 |
| N5: Students REST API | `node set2/n5-api/index.js` | http://localhost:8001 |
| N6: Middleware and API Testing | `node set2/n6-middleware/index.js` | http://localhost:8002 |

N4 provides `/`, `/about`, `/contact`, and a 404 response for unknown pages. [N4 screenshots](set2/n4-server/screenshots/).

### N5 and N6 API requests

Use Postman or Thunder Client. Run the requests in this order, using port 8001 for N5 or 8002 for N6:

| Method | Endpoint | Expected status |
| --- | --- | --- |
| GET | `/api/students` | 200 |
| GET | `/api/students/1` | 200 |
| POST | `/api/students` | 201 |
| PUT | `/api/students/4` | 200 |
| DELETE | `/api/students/4` | 200 |

POST JSON body:

```json
{"name":"Ana Reyes","section":"IV-BSIT B"}
```

PUT JSON body:

```json
{"name":"Ana Marie Reyes","section":"IV-BSIT B"}
```

Data is stored in memory. Restart the server to restore the three sample students and make the next created ID 4. Missing students return 404; invalid JSON or required fields return 400.

[N5 screenshots](set2/n5-api/screenshots/).

### N6 middleware evidence

The logger prints `[date/time] METHOD /requested/url` before routing. `jsonMiddleware` sets `Content-Type: application/json; charset=utf-8`, then calls `next()` so the route handler can send the response.

[Written middleware explanation](set2/n6-middleware/N6_answers.docx).

![N6 GET all](set2/n6-middleware/screenshots/01-get-all.png)
![N6 GET one](set2/n6-middleware/screenshots/02-get-one.png)
![N6 POST](set2/n6-middleware/screenshots/03-post.png)
![N6 PUT](set2/n6-middleware/screenshots/04-put.png)
![N6 DELETE](set2/n6-middleware/screenshots/05-delete.png)
![N6 request logger](set2/n6-middleware/screenshots/06-logger.png)
