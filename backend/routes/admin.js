const express = require('express');
const router = express.Router();
const { getPendingLeaves, approveLeave, rejectLeave } = require('../controllers/leaveController');
const authMiddleware = require('../middleware/authMiddleware');

// Middleware to check if user is Admin
function adminOnly(req, res, next) {
  if (req.user.role !== 'Admin') {
    return res.status(403).json({ message: 'Access denied. Admins only.' });
  }
  next();
}

// View all pending leaves
router.get('/leaves', authMiddleware, adminOnly, getPendingLeaves);

// Approve leave
router.put('/leaves/:id/approve', authMiddleware, adminOnly, approveLeave);

// Reject leave
router.put('/leaves/:id/reject', authMiddleware, adminOnly, rejectLeave);

module.exports = router;
