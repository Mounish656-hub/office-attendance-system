const express = require('express');
const router = express.Router();
const { markAttendance, getHistory } = require('../controllers/attendanceController');
const authMiddleware = require('../middleware/authMiddleware');

// Mark attendance
router.post('/mark', authMiddleware, markAttendance);

// Get attendance history
router.get('/history', authMiddleware, getHistory);

module.exports = router;
