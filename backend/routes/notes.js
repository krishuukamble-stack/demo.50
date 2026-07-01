const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { getNotes, uploadNotes, downloadNote, deleteNote } = require('../controllers/notesController');

router.get('/',                protect, getNotes);
router.post('/',               protect, authorize('admin', 'teacher'), upload.single('pdf'), uploadNotes);
router.get('/download/:id',    protect, downloadNote);
router.delete('/:id',          protect, authorize('admin', 'teacher'), deleteNote);

module.exports = router;
