const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  date:    { type: String, required: true },   // 'YYYY-MM-DD'
  batch:   { type: String, required: true },
  markedBy:{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  records: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status:  { type: String, enum: ['present', 'absent'], default: 'present' },
  }],
}, { timestamps: true });

// Compound index: one attendance record per date per batch
attendanceSchema.index({ date: 1, batch: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
