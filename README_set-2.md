# N5 - Students REST API
 
Student: GALLANONGO, GILBERT B.
Section: IV-BSIT B
 
## Run
 
```sh
node set2/n5-api/index.js
```
 
Base URL: http://localhost:8001
 
## Endpoints
 
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/students | Return all students |
| GET | /api/students/:id | Return one student |
| POST | /api/students | Create a student |
| PUT | /api/students/:id | Update a student's name and section |
| DELETE | /api/students/:id | Delete a student |
 
POST and PUT accept this JSON structure:
 
```json
{
  "name": "Ana Reyes",
  "section": "IV-BSIT B"
}
```
 
## Status codes
 
- 200: Successful read, update, or deletion
- 201: Student created
- 400: Invalid JSON or fields
- 404: Student or endpoint not found
- 405: Method not allowed
 
Data is stored in memory. Restarting restores the three sample students.
 
## Sample output
 
![GET all](screenshots/01-get-all.png)
![GET one](screenshots/02-get-one.png)
![POST](screenshots/03-post.png)
![PUT](screenshots/04-put.png)
![DELETE](screenshots/05-delete.png)
END - hanggang dito lang ang kokopyahin.
Step 6 - Commit 2
TERMINAL - patakbuhin sa repository na nakasaad
git add set2/n5-api
git commit -m "N5: document endpoints and add successful API request screenshots"
git push