const Attendance = require('../models/Attendance');
const User       = require('../models/User');

// @route  POST /api/attendance
// @access Admin, Teacher
const markAttendance = async (req, res) => {
  const { date, batch, attendance } = req.body;
  // attendance = { studentId: 'present'|'absent', ... }

  if (!date || !batch || !attendance) {
    return res.status(400).json({ message: 'date, batch and attendance are required' });
  }

  const records = Object.entries(attendance).map(([student, status]) => ({ student, status }));

  // Upsert: replace existing record for this date+batch
  const doc = await Attendance.findOneAndUpdate(
    { date, batch },
    { date, batch, markedBy: req.user._id, records },
    { upsert: true, new: true }
  ).populate('records.student', 'name rollNo');

  res.status(201).json(doc);
};

// @route  GET /api/attendance?date=&batch=
// @access Admin, Teacher
const getAttendance = async (req, res) => {
  const { date, batch } = req.query;
  const filter = {};
  if (date)  filter.date  = date;
  if (batch) filter.batch = batch;

  const records = await Attendance.find(filter)
    .populate('records.student', 'name rollNo')
    .populate('markedBy', 'name')
    .sort({ date: -1 });

  res.json(records);
};

// @route  GET /api/attendance/student/:id
// @access Student (own) or Admin/Teacher
const getStudentAttendance = async (req, res) => {
  const studentId = req.params.id;

  // Students can only see their own
  if (req.user.role === 'student' && req.user._id.toString() !== studentId) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  const records = await Attendance.find({ 'records.student': studentId }).sort({ date: -1 });
  const summary = records.map(r => {
    const rec = r.records.find(x => x.student.toString() === studentId);
    return { date: r.date, batch: r.batch, status: rec?.status };
  });

  res.json(summary);
};

module.exports = { markAttendance, getAttendance, getStudentAttendance };
