const Task = require('../models/tasks');

exports.getTasks = async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
};

// GET one
exports.getTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
};

// POST create
exports.createTask = async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
};

// PUT update
exports.updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id, 
    req.body, 
    { new: true } 
  );
  
  if (!task) return res.status(404).json({ message: "Task not found" });

  res.json(task);
};

// DELETE delete
exports.deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
}