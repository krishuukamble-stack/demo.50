const Result = require('../models/Result');
const User   = require('../models/User');

// @route  GET /api/results?batch=&exam=
const getResults = async (req, res) => {
  const filter = {};
  if (req.query.batch) filter.batch = req.query.batch;
  if (req.query.exam)  filter.exam  = req.query.exam;
  // Students see only their own results
  if (req.user.role === 'student') filter.student = req.user._id;

  const results = await Result.find(filter)
    .populate('student', 'name rollNo batch')
    .populate('enteredBy', 'name')
    .sort({ createdAt: -1 });
  res.json(results);
};

// @route  POST /api/results
// @access Admin, Teacher
const createResult = async (req, res) => {
  const { studentId, exam, subject, batch, marks, maxMarks, date } = req.body;
  if (!studentId || !exam || !subject || !batch || marks === undefined) {
    return res.status(400).json({ message: 'studentId, exam, subject, batch, marks are required' });
  }
  const result = await Result.create({
    student: studentId, exam, subject, batch,
    marks: Number(marks), maxMarks: Number(maxMarks) || 100,
    date: date || new Date().toISOString().split('T')[0],
    enteredBy: req.user._id,
  });
  res.status(201).json(await result.populate('student', 'name rollNo batch'));
};

// @route  DELETE /api/results/:id
// @access Admin
const deleteResult = async (req, res) => {
  const result = await Result.findByIdAndDelete(req.params.id);
  if (!result) return res.status(404).json({ message: 'Result not found' });
  res.json({ message: 'Result deleted' });
};

module.exports = { getResults, createResult, deleteResult };
