const Timetable = require('../models/Timetable');

// @route  GET /api/timetable?batch=
const getTimetable = async (req, res) => {
  const filter = {};
  if (req.query.batch) filter.batch = req.query.batch;
  if (req.user.role === 'student') filter.batch = req.user.batch;
  const slots = await Timetable.find(filter).sort({ day: 1, time: 1 });
  res.json(slots);
};

// @route  POST /api/timetable
// @access Admin
const createSlot = async (req, res) => {
  const { batch, day, time, subject, teacher, duration } = req.body;
  if (!batch || !day || !time || !subject || !teacher) {
    return res.status(400).json({ message: 'batch, day, time, subject, teacher are required' });
  }
  const slot = await Timetable.create({ batch, day, time, subject, teacher, duration: duration || 60 });
  res.status(201).json(slot);
};

// @route  DELETE /api/timetable/:id
// @access Admin
const deleteSlot = async (req, res) => {
  const slot = await Timetable.findByIdAndDelete(req.params.id);
  if (!slot) return res.status(404).json({ message: 'Slot not found' });
  res.json({ message: 'Slot deleted' });
};

module.exports = { getTimetable, createSlot, deleteSlot };
