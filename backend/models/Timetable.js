const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
  batch:    { type: String, required: true },
  day:      { type: String, required: true },   // 'Monday', 'Tuesday', etc.
  time:     { type: String, required: true },   // '09:00'
  subject:  { type: String, required: true },
  teacher:  { type: String, required: true },
  duration: { type: Number, default: 60 },      // minutes
}, { timestamps: true });

timetableSchema.index({ batch: 1, day: 1, time: 1 }, { unique: true });

module.exports = mongoose.model('Timetable', timetableSchema);
