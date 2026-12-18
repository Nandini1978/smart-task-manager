const ALLOWED_STATUSES = ["Pending", "In Progress", "Completed"];
const ALLOWED_PRIORITIES = ["Low", "Medium", "High"];

function validateTaskInput(input, { partial = false } = {}) {
  const errors = {};

  if (!partial || Object.hasOwn(input, "title")) {
    if (typeof input.title !== "string" || input.title.trim().length < 2) {
      errors.title = "Title must contain at least 2 characters.";
    } else if (input.title.trim().length > 100) {
      errors.title = "Title cannot exceed 100 characters.";
    }
  }

  if (Object.hasOwn(input, "description")) {
    if (typeof input.description !== "string" || input.description.length > 500) {
      errors.description = "Description must be text and cannot exceed 500 characters.";
    }
  }

  if (Object.hasOwn(input, "status") && !ALLOWED_STATUSES.includes(input.status)) {
    errors.status = `Status must be one of: ${ALLOWED_STATUSES.join(", ")}.`;
  }

  if (Object.hasOwn(input, "priority") && !ALLOWED_PRIORITIES.includes(input.priority)) {
    errors.priority = `Priority must be one of: ${ALLOWED_PRIORITIES.join(", ")}.`;
  }

  if (Object.hasOwn(input, "dueDate") && input.dueDate !== "" && input.dueDate !== null) {
    if (Number.isNaN(Date.parse(input.dueDate))) {
      errors.dueDate = "Due date must be a valid date.";
    }
  }

  return errors;
}

module.exports = { validateTaskInput, ALLOWED_STATUSES, ALLOWED_PRIORITIES };
