const mongoose = require("mongoose");
const Task = require("../models/Task");
const { validateTaskInput } = require("../utils/validateTask");

function sendValidationError(res, errors) {
  return res.status(400).json({
    success: false,
    message: "Please correct the highlighted fields.",
    errors
  });
}

async function getTasks(req, res, next) {
  try {
    const { search = "", status, priority } = req.query;
    const filter = {};

    if (status && status !== "All") filter.status = status;
    if (priority && priority !== "All") filter.priority = priority;
    if (search.trim()) {
      filter.$or = [
        { title: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } }
      ];
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
}

async function getTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

async function createTask(req, res, next) {
  try {
    const errors = validateTaskInput(req.body);
    if (Object.keys(errors).length) return sendValidationError(res, errors);

    const task = await Task.create({
      title: req.body.title.trim(),
      description: (req.body.description || "").trim(),
      status: req.body.status || "Pending",
      priority: req.body.priority || "Medium",
      dueDate: req.body.dueDate || null
    });

    res.status(201).json({ success: true, message: "Task created.", data: task });
  } catch (error) {
    next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }

    const errors = validateTaskInput(req.body, { partial: true });
    if (Object.keys(errors).length) return sendValidationError(res, errors);

    const updates = {};
    ["title", "description", "status", "priority", "dueDate"].forEach((field) => {
      if (Object.hasOwn(req.body, field)) {
        updates[field] = field === "title" || field === "description"
          ? req.body[field].trim()
          : req.body[field] || null;
      }
    });

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, message: "Task updated.", data: task });
  } catch (error) {
    next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, message: "Task deleted." });
  } catch (error) {
    next(error);
  }
}

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
