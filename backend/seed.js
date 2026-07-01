// Run this ONCE after deploying to seed your Atlas database:
// MONGO_URI="mongodb+srv://..." node seed.js

require('dotenv').config();
const mongoose = require('mongoose');
const User         = require('./models/User');
const Announcement = require('./models/Announcement');
const Timetable    = require('./models/Timetable');
const connectDB    = require('./config/db');

const seed = async () => {
  await connectDB();

  // Wipe existing data
  await Promise.all([
    User.deleteMany({}),
    Announcement.deleteMany({}),
    Timetable.deleteMany({}),
  ]);

  console.log('🌱 Seeding...');

  const admin = await User.create({
    name: 'Admin User', email: 'admin@tuition.com',
    password: 'password123', role: 'admin', phone: '9000000001',
  });

  await User.create([
    { name: 'Mrs. Patil',    email: 'teacher@tuition.com',  password: 'password123', role: 'teacher', phone: '9000000002', subjects: ['Mathematics','Physics'] },
    { name: 'Mr. Kulkarni',  email: 'kulkarni@tuition.com', password: 'password123', role: 'teacher', phone: '9000000003', subjects: ['Chemistry'] },
    { name: 'Aarav Patil',   email: 'student@tuition.com',  password: 'password123', role: 'student', phone: '9876543210', batch: 'Class 10', rollNo: 'S001' },
    { name: 'Priya Kulkarni',email: 'priya@tuition.com',    password: 'password123', role: 'student', phone: '9123456789', batch: 'Class 10', rollNo: 'S002' },
    { name: 'Rohan Deshmukh',email: 'rohan@tuition.com',    password: 'password123', role: 'student', phone: '9988776655', batch: 'Class 11', rollNo: 'S003' },
    { name: 'Sneha Wagh',    email: 'sneha@tuition.com',    password: 'password123', role: 'student', phone: '9012345678', batch: 'Class 12', rollNo: 'S004' },
    { name: 'Kiran More',    email: 'kiran@tuition.com',    password: 'password123', role: 'student', phone: '9765432100', batch: 'Class 11', rollNo: 'S005' },
  ]);

  await Announcement.create([
    { title: 'Welcome to TuitionMS!', message: 'Our platform is live. Login and explore your dashboard.', audience: 'All', pinned: true, author: admin._id },
    { title: 'Annual Exam Schedule',  message: 'Annual exams start 15th March. Check the timetable.', audience: 'Students', pinned: false, author: admin._id },
  ]);

  await Timetable.create([
    { batch: 'Class 10', day: 'Monday',    time: '09:00', subject: 'Mathematics', teacher: 'Mrs. Patil',   duration: 60 },
    { batch: 'Class 10', day: 'Wednesday', time: '09:00', subject: 'Physics',     teacher: 'Mrs. Patil',   duration: 60 },
    { batch: 'Class 10', day: 'Friday',    time: '10:00', subject: 'Chemistry',   teacher: 'Mr. Kulkarni', duration: 60 },
    { batch: 'Class 11', day: 'Tuesday',   time: '10:00', subject: 'Mathematics', teacher: 'Mrs. Patil',   duration: 90 },
    { batch: 'Class 11', day: 'Thursday',  time: '09:00', subject: 'Physics',     teacher: 'Mrs. Patil',   duration: 60 },
    { batch: 'Class 12', day: 'Monday',    time: '11:00', subject: 'Chemistry',   teacher: 'Mr. Kulkarni', duration: 60 },
    { batch: 'Class 12', day: 'Saturday',  time: '09:00', subject: 'Revision',    teacher: 'Mrs. Patil',   duration: 120 },
  ]);

  console.log('✅ Seed complete!');
  console.log('');
  console.log('Login credentials:');
  console.log('  admin@tuition.com   / password123');
  console.log('  teacher@tuition.com / password123');
  console.log('  student@tuition.com / password123');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
