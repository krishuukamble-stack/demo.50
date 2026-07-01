const Notes = require('../models/Notes');

// @route  GET /api/notes?batch=&subject=
const getNotes = async (req, res) => {
  const filter = {};
  if (req.query.batch)   filter.batch   = req.query.batch;
  if (req.query.subject) filter.subject = req.query.subject;
  if (req.user.role === 'student') filter.batch = req.user.batch;

  const notes = await Notes.find(filter)
    .populate('uploadedBy', 'name')
    .sort({ createdAt: -1 });
  res.json(notes);
};

// @route  POST /api/notes  (multipart/form-data)
// @access Admin, Teacher
const uploadNotes = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'PDF file is required' });
  const { title, subject, batch } = req.body;
  if (!title || !subject || !batch) {
    return res.status(400).json({ message: 'title, subject and batch are required' });
  }

  const sizeKB  = req.file.size / 1024;
  const sizeFmt = sizeKB > 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${Math.round(sizeKB)} KB`;

  const note = await Notes.create({
    title, subject, batch,
    fileName:   req.file.originalname,
    fileData:   req.file.buffer,    // raw bytes from memory storage
    fileSize:   sizeFmt,
    uploadedBy: req.user._id,
  });

  res.status(201).json(await note.populate('uploadedBy', 'name'));
};

// @route  GET /api/notes/download/:id
// @access Authenticated
const downloadNote = async (req, res) => {
  const note = await Notes.findById(req.params.id).select('+fileData');
  if (!note) return res.status(404).json({ message: 'Note not found' });

  res.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': `attachment; filename="${note.fileName}"`,
  });
  res.send(note.fileData);
};

// @route  DELETE /api/notes/:id
// @access Admin, Teacher
const deleteNote = async (req, res) => {
  const note = await Notes.findByIdAndDelete(req.params.id);
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json({ message: 'Note deleted' });
};

module.exports = { getNotes, uploadNotes, downloadNote, deleteNote };
