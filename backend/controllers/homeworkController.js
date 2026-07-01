const Homework = require('../models/Homework');

// @route  GET /api/homework?batch=
const getHomework = async (req, res) => {
  const filter = {};
  if (req.query.batch) filter.batch = req.query.batch;
  // Students only see their batch
  if (req.user.role === 'student') filter.batch = req.user.batch;

  const homework = await Homework.find(filter)
    .populate('assignedBy', 'name')
    .sort({ createdAt: -1 });
  res.json(homework);
};

// @route  POST /api/homework
// @access Admin, Teacher
const createHomework = async (req, res) => {
  const { title, subject, description, batch, dueDate } = req.body;
  if (!title || !subject || !batch || !dueDate) {
    return res.status(400).json({ message: 'title, subject, batch, dueDate are required' });
  }
  const hw = await Homework.create({ title, subject, description, batch, dueDate, assignedBy: req.user._id });
  res.status(201).json(await hw.populate('assignedBy', 'name'));
};

// @route  PUT /api/homework/:id
// @access Admin, Teacher
const updateHomework = async (req, res) => {
  const hw = await Homework.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!hw) return res.status(404).json({ message: 'Homework not found' });
  res.json(hw);
};

// @route  DELETE /api/homework/:id
// @access Admin, Teacher
const deleteHomework = async (req, res) => {
  const hw = await Homework.findByIdAndDelete(req.params.id);
  if (!hw) return res.status(404).json({ message: 'Homework not found' });
  res.json({ message: 'Homework deleted' });
};

module.exports = { getHomework, createHomework, updateHomework, deleteHomework };
