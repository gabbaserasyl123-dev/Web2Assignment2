# Assignment 2: Web Application Architecture with Express
## Personal Portfolio Management System with Express.js

Name: Yerassyl Gabbas

Group: SE-2513

### Objective
Develop a backend application using Node.js and Express.js for managing personal portfolio information. The main focus of this assignment is to understand MVC architecture, modular routing, controllers, models, middleware, and error handling.
 All functionality is available through HTTP endpoints and tested with Postman.


Profile fields: `id`, `name`, `email`, `title`, `bio`.

Example body for POST / PUT:

```json
{
  "name": "Bek Aman",
  "email": "bek@example.com",
  "title": "Frontend Developer",
  "bio": "I like building user interfaces."
}
```

## Steps

### Step 1. Project setup
I created the project with `npm init -y` and installed Express with `npm install express`.

### Step 2. Express server
`app.js` creates the server on port 3000 and uses `express.json()` to read JSON bodies.

### Step 3. MVC architecture
The model (`models/`) stores data, the controller (`controllers/`) handles requests and responses, and the routes (`routes/`) connect URLs to controller functions. `app.js` has no business logic.

### Step 4. Modular routing
`routes/profileRoutes.js` uses `express.Router()` and is mounted in `app.js` at `/api/profiles`.

### Step 5. Profile CRUD (Postman tests)

**GET all profiles**:
![Get all profiles](<screenshots/Screenshot 2026-12-22 010327.png>)
**GET profile by ID (200)**
![GET by id](<screenshots/Screenshot 2026-12-22 010648.png>)
**POST create profile (201)**
![POST 201](<screenshots/Screenshot 2026-12-22 125306.png>)

**GET all after POST**
![GET all after POST](<screenshots/Screenshot 2026-12-22 125333.png>)


**PUT update profile (200)**
![PUT 200](<screenshots/Screenshot 2026-12-22 125444.png>)

**DELETE profile (200)**
![DELETE 200](<screenshots/Screenshot 2026-12-22 125510.png>)

### Step 6. Validation middleware
`middleware/validateProfile.js` checks that `name`, `email`, `title` and `bio` are non-empty strings and that the email looks valid. It runs before the controller on POST and PUT.

**Missing fields (400)**
![POST missing](<screenshots/Screenshot 2026-12-22 171950.png>)

**Invalid email (400)**
![POST email](<screenshots/Screenshot 2026-12-22 172053.png>)

**Empty field (400)**
![POST empty](<screenshots/Screenshot 2026-12-23 152933.png>)

**PUT with incomplete body (400)**
![PUT 400](<screenshots/Screenshot 2026-12-23 153314.png>)

### Step 7. Logger middleware
`middleware/logger.js` prints the time, method and URL of every request.

![Logger](<screenshots/Screenshot 2026-12-23 153451.png>)
### Step 8. Error handling

**Profile not found (404)**
![GET 404](<screenshots/Screenshot 2026-12-22 235824.png>)

**Invalid ID (400)**
![GET 400](<screenshots/Screenshot 2026-12-22 010723.png>)

**Unknown route (404)**
![Route 404](<screenshots/Screenshot 2026-12-23 153726.png>)

**Malformed JSON (400)**
![JSON 400](<screenshots/Screenshot 2026-12-22 235755.png>)

## Summary
I build a backend application for managing portfolio profiles. While building, I learned perks of MVC arhitecture, for example, you can change one part without risking to break other parts. Routes, they bind methods with URL and separate folders and files keeps app.js clean. 