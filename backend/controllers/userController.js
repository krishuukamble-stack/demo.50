const User = require('../models/User');

// @route  GET /api/students
// @access Admin
const getStudents = async (req, res) => {
  const students = await User.find({ role: 'student', isActive: true }).sort({ createdAt: -1 });
  res.json(students);
};

// @route  POST /api/students
// @access Admin
const createStudent = async (req, res) => {
  const { name, email, password, phone, batch, rollNo } = req.body;
  if (!name || !email || !password || !batch) {
    return res.status(400).json({ message: 'Name, email, password, batch are required' });
  }
  const student = await User.create({ name, email, password, phone, batch, rollNo, role: 'student' });
  res.status(201).json(student);
};

// @route  PUT /api/students/:id
// @access Admin
const updateStudent = async (req, res) => {
  const { password, ...rest } = req.body;
  const student = await User.findByIdAndUpdate(req.params.id, rest, { new: true, runValidators: true });
  if (!student) return res.status(404).json({ message: 'Student not found' });

  // Update password only if provided
  if (password) {
    student.password = password;
    await student.save();
  }
  res.json(student);
};

// @route  DELETE /api/students/:id
// @access Admin
const deleteStudent = async (req, res) => {
  const student = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student removed' });
};

// @route  GET /api/teachers
// @access Admin
const getTeachers = async (req, res) => {
  const teachers = await User.find({ role: 'teacher', isActive: true }).sort({ createdAt: -1 });
  res.json(teachers);
};

// @route  POST /api/teachers
// @access Admin
const createTeacher = async (req, res) => {
  const { name, email, password, phone, subjects } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, password are required' });
  }
  const teacher = await User.create({ name, email, password, phone, subjects: subjects || [], role: 'teacher' });
  res.status(201).json(teacher);
};

// @route  GET /api/admin/stats
// @access Admin
const getAdminStats = async (req, res) => {
  const [students, teachers] = await Promise.all([
    User.countDocuments({ role: 'student', isActive: true }),
    User.countDocuments({ role: 'teacher', isActive: true }),
  ]);
  res.json({ students, teachers });
};

module.exports = { getStudents, createStudent, updateStudent, deleteStudent, getTeachers, createTeacher, getAdminStats };
