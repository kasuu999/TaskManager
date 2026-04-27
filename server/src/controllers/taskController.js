const Task = require('../models/Task');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/tasks
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, data: tasks });
});

// POST /api/tasks
const createTask = asyncHandler(async (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ success: false, message: 'Title is required' });
  }

  const task = await Task.create({ title });
  res.status(201).json({ success: true, data: task });
});

// DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found' });
  }

  await task.deleteOne();
  res.status(200).json({ success: true, message: 'Task deleted' });
});

// PATCH /api/tasks/:id/toggle
const toggleTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found' });
  }

  task.completed = !task.completed;
  await task.save();
  res.status(200).json({ success: true, data: task });
});

module.exports = { getTasks, createTask, deleteTask, toggleTask };