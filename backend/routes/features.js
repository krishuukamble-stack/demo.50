const router    = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const { getResults, createResult, deleteResult } = require('../controllers/resultsController');
const { getAnnouncements, createAnnouncement, togglePin, deleteAnnouncement } = require('../controllers/announcementsController');
const { getTimetable, createSlot, deleteSlot } = require('../controllers/timetableController');

// Results
router.get('/results',        protect, getResults);
router.post('/results',       protect, authorize('admin', 'teacher'), createResult);
router.delete('/results/:id', protect, authorize('admin'), deleteResult);

// Announcements
router.get('/announcements',           protect, getAnnouncements);
router.post('/announcements',          protect, authorize('admin'), createAnnouncement);
router.patch('/announcements/:id/pin', protect, authorize('admin'), togglePin);
router.delete('/announcements/:id',    protect, authorize('admin'), deleteAnnouncement);

// Timetable
router.get('/timetable',        protect, getTimetable);
router.post('/timetable',       protect, authorize('admin'), createSlot);
router.delete('/timetable/:id', protect, authorize('admin'), deleteSlot);

module.exports = router;
