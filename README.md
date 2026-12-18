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

## Code0 Activities

Code0 was used as an AI development assistant during the development and review of this Smart Task Manager application.

### Activity 1 – Initial Backend Code Review
- **Files reviewed:** `server.js`
- **Code0 contribution:** Explained the Express server, middleware, health-check route and identified missing backend functionality.
- **Independent verification:** Checked that the backend health endpoint responded when the server was running.
- **Outcome:** Identified the backend features needed for the application.

### Activity 2 – MongoDB Task Model Review
- **Files reviewed:** `backend/src/models/Task.js`
- **Code0 contribution:** Explained the task schema, field types, validation rules, default values and timestamps.
- **Independent verification:** Compared the explanation with the actual Task model implementation.
- **Outcome:** Improved understanding of how task data is structured and validated.

### Activity 3 – Backend CRUD API Review
- **Files reviewed:** Task controller, routes, validation utility and error-handling middleware.
- **Code0 contribution:** Explained task creation, retrieval, updating, deletion, filtering and error handling.
- **Independent verification:** Reviewed the corresponding backend source files.
- **Outcome:** Improved understanding of the REST API and backend request flow.

### Activity 4 – Frontend and Backend Integration Review
- **Files reviewed:** `frontend/src/App.jsx`, `frontend/src/api.js`, `frontend/src/main.jsx`
- **Code0 contribution:** Explained React state management, API communication, task operations, search, filters, loading states and error handling.
- **Independent verification:** Checked the actual `App.jsx` implementation, including `loadTasks`, `handleDelete`, `editingId`, `loading` and `saving`.
- **Outcome:** Identified improvements such as global task statistics, request cancellation and individual action loading states.

### AI Usage and Independent Verification

Code0 was used to support code understanding, code review and debugging. The generated explanations were compared with the actual project files. Testing was performed separately where possible.

**Known limitation:** MongoDB Atlas connectivity and complete end-to-end application testing remain to be verified.

## Security notes

- Keep `backend/.env` private and never commit database credentials.
- Configure MongoDB Atlas Network Access with the required trusted IP addresses.
- For production deployment, configure an explicit frontend origin, HTTPS, authentication and appropriate rate limiting.

## Author

Add your name and any required course or assessment details here before publishing.
