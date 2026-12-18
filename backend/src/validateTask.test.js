const test = require("node:test");
const assert = require("node:assert/strict");
const { validateTaskInput } = require("../src/utils/validateTask");

test("accepts a valid task", () => {
  const errors = validateTaskInput({
    title: "Finish assignment",
    description: "Complete the MERN project",
    status: "Pending",
    priority: "High"
  });
  assert.deepEqual(errors, {});
});

test("rejects a title that is too short", () => {
  const errors = validateTaskInput({ title: " " });
  assert.ok(errors.title);
});

test("rejects an unsupported status", () => {
  const errors = validateTaskInput({ title: "Valid title", status: "Started" });
  assert.ok(errors.status);
});

test("rejects a description longer than 500 characters", () => {
  const errors = validateTaskInput({ title: "Valid title", description: "x".repeat(501) });
  assert.ok(errors.description);
});

test("allows partial updates that only change priority", () => {
  const errors = validateTaskInput({ priority: "Low" }, { partial: true });
  assert.deepEqual(errors, {});
});
