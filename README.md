# Smart Task Manager

A full-stack MERN application for organizing personal tasks. Users can create, view, edit, delete, search and filter tasks, update task status, set priorities and due dates, and view a summary dashboard.

> Assessment note: This repository includes the application source and setup documentation. Before submission, run it locally, complete the verification checklist, add your own screenshots, and complete the remaining genuine Code0 activity records. Do not claim tests or Code0 activities that you have not actually performed.

## Features

- Create, read, update and delete tasks.
- Task title and description validation.
- Status: Pending, In Progress, Completed.
- Priority: Low, Medium, High.
- Optional due date.
- Search by title or description.
- Filter by status and priority.
- Dashboard counts for total, pending, in-progress and completed tasks.
- API health endpoint, structured JSON responses, 404 handling and centralized error handling.

## Technology stack

- Frontend: React, Vite, JavaScript, Lucide React, CSS.
- Backend: Node.js, Express.
- Database: MongoDB Atlas or local MongoDB, accessed with Mongoose.
- Tests: Node.js built-in test runner.

## Architecture

```text
Browser (React + Vite)
        |
        | HTTP / JSON
        v
Express REST API (Node.js)
        |
        | Mongoose
        v
MongoDB (Atlas or local)
```

The frontend calls `/api/tasks` endpoints. The Express controllers validate incoming data and use the Mongoose Task model to persist records in MongoDB.

## Project structure

```text
smart-task-manager/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/taskController.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Task.js
│   │   ├── routes/taskRoutes.js
│   │   ├── utils/validateTask.js
│   │   └── app.js
│   ├── test/validateTask.test.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/App.jsx
│   ├── src/api.js
│   ├── src/main.jsx
│   ├── src/styles.css
│   ├── .env.example
│   └── package.json
├── .gitignore
└── package.json
```

## Prerequisites

- Node.js 18 or later and npm.
- A MongoDB Atlas cluster or a local MongoDB server.
- Git (for publishing to GitHub).

## Setup and run

### 1. Configure MongoDB

Create a database user in MongoDB Atlas and allow your current public IP address under **Network Access**. In Atlas, open **Connect → Drivers** and copy the Node.js connection string.

Copy `backend/.env.example` to `backend/.env` and fill in your own values:

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/smart_task_manager?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

Replace the placeholders locally. If your password contains reserved URL characters, URL-encode those characters. Never commit `.env` or share your database password.

### 2. Install dependencies

From the project root:

```bash
npm install
npm run install:all
```

### 3. Start the backend and frontend

From the project root:

```bash
npm run dev
```

The API starts at `http://localhost:5000` and the frontend at `http://localhost:5173`.

You can also run them in separate terminals:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

### 4. Verify the API

Open `http://localhost:5000/api/health`. Expected JSON:

```json
{
  "success": true,
  "message": "Smart Task Manager API is healthy."
}
```

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/tasks` | List tasks; supports `search`, `status`, `priority` query parameters |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Example request body:

```json
{
  "title": "Complete project report",
  "description": "Review and submit the final report",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-20"
}
```

Successful API responses use a `success` field and return the resource under `data`. Validation errors return HTTP 400 with an `errors` object. Missing resources return HTTP 404.

## Tests

Run backend validation tests:

```bash
npm test
```

The automated tests cover valid input, short titles, unsupported statuses, overly long descriptions and partial updates. These tests exercise the input-validation helper; they are not a substitute for manually testing the full API and database workflows.

## Manual verification checklist

Complete this checklist on your own machine before submission:

- [ ] Backend connects successfully to MongoDB.
- [ ] `/api/health` returns HTTP 200.
- [ ] Create a task and confirm it appears in the list.
- [ ] Refresh the page and confirm the task persists.
- [ ] Edit a task and confirm the change persists.
- [ ] Change status and priority.
- [ ] Search by a word in the title or description.
- [ ] Filter by status and priority.
- [ ] Delete a task and confirm it disappears.
- [ ] Try an empty/too-short title and confirm validation appears.
- [ ] Run `npm test` and record the actual result.
- [ ] Run `npm run build --prefix frontend` and confirm the production build succeeds.

## Screenshots / demo

Add screenshots captured from your own running application before submission. Suggested files:

- `docs/screenshots/dashboard.png`
- `docs/screenshots/create-task.png`
- `docs/screenshots/filtered-tasks.png`

Do not use mock screenshots as proof of a working application. If you record a demo, add its public link here.

## Code0 AI-assisted development record

The assessment asks for 3–5 real Code0 activities. Only the activity actually completed so far is recorded below. Add further entries after performing the activity in the Code0 VS Code extension and independently checking its result. Do not present planned activities as completed.

### Activity 1 — Initial backend code review (completed)

- **What Code0 helped with:** Reviewed the initial `server.js`, explained Express setup, middleware, the health-check route and port configuration, and identified missing database connection, CRUD routes, validation and error handling.
- **What I independently verified:** Started the backend and opened the local health-check URL to verify the response.
- **Outcome:** Identified the backend features needed for the task manager.

### Additional activity records — complete after actual Code0 use

For each real activity, record:

- **Activity/task:** What you asked Code0 to help with.
- **Code0 assistance:** What it suggested or changed.
- **Independent verification:** What you personally ran, inspected or tested.
- **Outcome:** What worked, what you changed, and any remaining issue.

Suggested areas to investigate (these are ideas, not completed activities): Mongoose model and CRUD route review; frontend-to-API integration; validation/error-handling review; test-case review. Only add them after doing them.

## Known limitations

- No user authentication or multi-user access control.
- No pagination; the list endpoint currently returns all matching tasks.
- No automated end-to-end browser tests.
- No hosted production deployment is included.
- The application requires a reachable MongoDB instance; the API intentionally exits with a clear startup error if database configuration or connectivity is missing.

## Security notes

- Keep `backend/.env` private and never commit database credentials.
- Configure MongoDB Atlas Network Access with the required trusted IP addresses.
- For production deployment, configure an explicit frontend origin, HTTPS, authentication and appropriate rate limiting.

## Author

Add your name and any required course or assessment details here before publishing.
