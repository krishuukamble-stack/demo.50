const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getStudents, createStudent, updateStudent, deleteStudent,
  getTeachers, createTeacher, getAdminStats,
} = require('../controllers/userController');

const adminOnly = [protect, authorize('admin')];

// Students
router.get('/students',          protect, authorize('admin', 'teacher'), getStudents);   // teachers need this to mark attendance
router.post('/students',         ...adminOnly, createStudent);
router.put('/students/:id',      ...adminOnly, updateStudent);
router.delete('/students/:id',   ...adminOnly, deleteStudent);

// Teachers
router.get('/teachers',          ...adminOnly, getTeachers);
router.post('/teachers',         ...adminOnly, createTeacher);
router.put('/teachers/:id',      ...adminOnly, updateStudent);   // reuse update logic
router.delete('/teachers/:id',   ...adminOnly, deleteStudent);   // reuse delete logic

// Dashboard stats
router.get('/admin/stats',       ...adminOnly, getAdminStats);

module.exports = router;
