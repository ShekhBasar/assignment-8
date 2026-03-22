const Task = require('../models/Task');

// Get all tasks
// I also added simple search using ?q=word
const getAllTasks = async (req, res) => {
  try {
    // simple approach: if q exists, search; otherwise return all
    let tasks;

    if (req.query.q && req.query.q.trim() !== '') {
      // Search by title text (case-insensitive)
      tasks = await Task.find({
        title: { $regex: req.query.q, $options: 'i' }
      }).sort({ createdAt: -1 });
    } else {
      tasks = await Task.find().sort({ createdAt: -1 });
    }

    res.status(200).json({ success: true, count: tasks.length, tasks });
  } catch (error) {
    console.log('Error in getAllTasks:', error.message);
    res.status(500).json({ success: false, message: 'Server error while fetching tasks' });
  }
};

// Get one task by id
const getSingleTask = async (req, res) => {
  try {
    // req.params.id comes from URL like /api/tasks/123
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({ success: true, task });
  } catch (error) {
    // If id format is wrong, mongoose throws CastError
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid id format' });
    }
    console.log('Error in getSingleTask:', error.message);
    res.status(500).json({ success: false, message: 'Server error while fetching task' });
  }
};

// Create new task
const createTask = async (req, res) => {
  try {
    const { title, completed } = req.body;

    // Basic validation
    if (!title || title.trim() === '') {
      return res.status(400).json({ success: false, message: 'Title is required' });
    }

    const task = new Task({
      title: title.trim(),
      completed: completed === true
    });

    await task.save();

    res.status(201).json({ success: true, message: 'Task created', task });
  } catch (error) {
    console.log('Error in createTask:', error.message);
    res.status(500).json({ success: false, message: 'Server error while creating task' });
  }
};

// Update existing task
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // If title is sent, update it
    if (req.body.title !== undefined) {
      if (req.body.title.trim() === '') {
        return res.status(400).json({ success: false, message: 'Title cannot be empty' });
      }
      task.title = req.body.title.trim();
    }

    // If completed is sent, update it
    if (req.body.completed !== undefined) {
      task.completed = req.body.completed;
    }

    await task.save();

    res.status(200).json({ success: true, message: 'Task updated', task });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid id format' });
    }
    console.log('Error in updateTask:', error.message);
    res.status(500).json({ success: false, message: 'Server error while updating task' });
  }
};

// Delete task by id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    await task.deleteOne();

    res.status(200).json({ success: true, message: 'Task deleted' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid id format' });
    }
    console.log('Error in deleteTask:', error.message);
    res.status(500).json({ success: false, message: 'Server error while deleting task' });
  }
};

module.exports = {
  getAllTasks,
  getSingleTask,
  createTask,
  updateTask,
  deleteTask
};
