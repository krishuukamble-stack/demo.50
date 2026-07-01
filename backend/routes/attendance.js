const router = require('express').Router();
const { protect, authorize }  = require('../middleware/auth');
const { markAttendance, getAttendance, getStudentAttendance } = require('../controllers/attendanceController');

router.post('/',              protect, authorize('admin', 'teacher'), markAttendance);
router.get('/',               protect, authorize('admin', 'teacher'), getAttendance);
router.get('/student/:id',    protect, getStudentAttendance);

module.exports = router;
