const mongoose = require('mongoose');

const notesSchema = new mongoose.Schema({
  title:      { type: String, required: true, trim: true },
  subject:    { type: String, required: true },
  batch:      { type: String, required: true },
  fileName:   { type: String, required: true },   // original file name
  fileData:   { type: Buffer, required: true, select: false },    // actual PDF bytes (stored in MongoDB)
  fileSize:   { type: String, default: '' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

// Never send raw file bytes in list responses — only on direct download
notesSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.fileData;
  return obj;
};

module.exports = mongoose.model('Notes', notesSchema);
