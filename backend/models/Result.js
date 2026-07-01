const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  student:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  exam:       { type: String, required: true },
  subject:    { type: String, required: true },
  batch:      { type: String, required: true },
  marks:      { type: Number, required: true },
  maxMarks:   { type: Number, default: 100 },
  date:       { type: String, default: () => new Date().toISOString().split('T')[0] },
  enteredBy:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);
