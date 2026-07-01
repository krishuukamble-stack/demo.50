const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const { getHomework, createHomework, updateHomework, deleteHomework } = require('../controllers/homeworkController');

router.get('/',     protect, getHomework);
router.post('/',    protect, authorize('admin', 'teacher'), createHomework);
router.put('/:id',  protect, authorize('admin', 'teacher'), updateHomework);
router.delete('/:id', protect, authorize('admin', 'teacher'), deleteHomework);

module.exports = router;
