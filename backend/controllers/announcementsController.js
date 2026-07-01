const Announcement = require('../models/Announcement');

// @route  GET /api/announcements
const getAnnouncements = async (req, res) => {
  const filter = {};
  // Students/Teachers only see relevant announcements
  if (req.user.role === 'student') {
    filter.$or = [{ audience: 'All' }, { audience: 'Students' }];
  } else if (req.user.role === 'teacher') {
    filter.$or = [{ audience: 'All' }, { audience: 'Teachers' }];
  }

  const items = await Announcement.find(filter)
    .populate('author', 'name role')
    .sort({ pinned: -1, createdAt: -1 });
  res.json(items);
};

// @route  POST /api/announcements
// @access Admin
const createAnnouncement = async (req, res) => {
  const { title, message, audience } = req.body;
  if (!title || !message) return res.status(400).json({ message: 'title and message are required' });

  const ann = await Announcement.create({ title, message, audience: audience || 'All', author: req.user._id });
  res.status(201).json(await ann.populate('author', 'name role'));
};

// @route  PATCH /api/announcements/:id/pin
// @access Admin
const togglePin = async (req, res) => {
  const ann = await Announcement.findById(req.params.id);
  if (!ann) return res.status(404).json({ message: 'Announcement not found' });
  ann.pinned = !ann.pinned;
  await ann.save();
  res.json(ann);
};

// @route  DELETE /api/announcements/:id
// @access Admin
const deleteAnnouncement = async (req, res) => {
  const ann = await Announcement.findByIdAndDelete(req.params.id);
  if (!ann) return res.status(404).json({ message: 'Announcement not found' });
  res.json({ message: 'Announcement deleted' });
};

module.exports = { getAnnouncements, createAnnouncement, togglePin, deleteAnnouncement };
