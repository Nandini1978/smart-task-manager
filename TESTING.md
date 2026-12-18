# Testing notes

## Automated validation tests

Run `npm test` from the repository root. This runs Node's built-in test runner in `backend`.

Covered cases:
1. Valid task input.
2. Too-short title.
3. Unsupported status.
4. Description exceeding 500 characters.
5. Partial update containing only priority.

## Manual API test examples

Health check:

```bash
curl http://localhost:5000/api/health
```

Create a task:

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Test task\",\"description\":\"Check CRUD\",\"priority\":\"High\"}"
```

List tasks:

```bash
curl http://localhost:5000/api/tasks
```

For update and delete, use the `_id` returned by the create/list response:

```bash
curl -X PUT http://localhost:5000/api/tasks/REPLACE_WITH_TASK_ID \
  -H "Content-Type: application/json" \
  -d "{\"status\":\"Completed\"}"
```

```bash
curl -X DELETE http://localhost:5000/api/tasks/REPLACE_WITH_TASK_ID
```

Record actual results and any defects found during your own test run before submitting.
