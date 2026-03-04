const express = require('express');
const router = express.Router();
const { applyLeave, getLeaveHistory, cancelLeave } = require('../controllers/leaveController');
const authMiddleware = require('../middleware/authMiddleware');

// Apply for leave
router.post('/apply', authMiddleware, applyLeave);

// View leave history
router.get('/history', authMiddleware, getLeaveHistory);

// Cancel leave
router.put('/:id/cancel', authMiddleware, cancelLeave);

module.exports = router;
