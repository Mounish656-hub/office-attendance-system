const Attendance = require('../models/Attendance');

//mark attendance
exports.markAttendance = async (req, res) => {
  try {
    const { status } = req.body;
    const attendance = new Attendance({
      user: req.user.id,   // comes from JWT middleware
      status
    });
    await attendance.save();
    res.status(201).json({ message: 'Attendance marked successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//get attendance history
exports.getHistory = async (req, res) => {
  try {
    const records = await Attendance.find({ user: req.user.id }).sort({ date: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
