# N5 - Students REST API

Run from the repository root:

```sh
node set2/n5-api/index.js
```

Base URL: `http://localhost:8001`.

| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| GET | `/api/students` | List students | 200 |
| GET | `/api/students/:id` | Get one student | 200 |
| POST | `/api/students` | Create a student | 201 |
| PUT | `/api/students/:id` | Update a student | 200 |
| DELETE | `/api/students/:id` | Delete a student | 200 |

POST and PUT require `Content-Type: application/json` and a body containing non-empty `name` and `section`:

```json
{"name":"Ana Reyes","section":"IV-BSIT B"}
```

Example request:

```sh
curl -X POST http://localhost:8001/api/students -H "Content-Type: application/json" -d '{"name":"Ana Reyes","section":"IV-BSIT B"}'
```

Use Postman or Thunder Client for the submitted request screenshots. Invalid JSON or missing required fields return 400; unknown students/endpoints return 404; unsupported methods on student endpoints return 405. The three sample records reset when the server restarts; the next created ID starts at 4. Stop using Ctrl+C.

Evidence: [GET all](screenshots/01-get-all.png), [GET one](screenshots/02-get-one.png), [POST](screenshots/03-post.png), [PUT](screenshots/04-put.png), [DELETE](screenshots/05-delete.png).
