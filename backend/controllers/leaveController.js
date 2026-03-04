const Leave = require('../models/Leave');

// Apply for leave
exports.applyLeave = async (req, res) => {
  try {
    const { type, startDate, endDate, reason } = req.body;
    const leave = new Leave({
      user: req.user.id,
      type,
      startDate,
      endDate,
      reason
    });
    await leave.save();
    res.status(201).json({ message: 'Leave applied successfully', leave });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// View leave history
exports.getLeaveHistory = async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Cancel leave
exports.cancelLeave = async (req, res) => {
  try {
    const leave = await Leave.findOne({ _id: req.params.id, user: req.user.id });
    if (!leave) return res.status(404).json({ message: 'Leave not found' });
    if (leave.status !== 'pending') return res.status(400).json({ message: 'Only pending leaves can be cancelled' });

    leave.status = 'cancelled';
    await leave.save();
    res.json({ message: 'Leave cancelled successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin: view all pending leaves
exports.getPendingLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ status: 'pending' }).populate('user', 'name email role');
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin: approve leave
exports.approveLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: 'Leave not found' });
    if (leave.status !== 'pending') return res.status(400).json({ message: 'Leave already processed' });

    leave.status = 'approved';
    await leave.save();
    res.json({ message: 'Leave approved successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin: reject leave
exports.rejectLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: 'Leave not found' });
    if (leave.status !== 'pending') return res.status(400).json({ message: 'Leave already processed' });

    leave.status = 'rejected';
    await leave.save();
    res.json({ message: 'Leave rejected successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
