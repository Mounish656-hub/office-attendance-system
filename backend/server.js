const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());

//Authentication Routes
const authRoutes = require('./routes/authroute');
app.use('/auth', authRoutes);

//attendance route
const attendanceRoutes = require('./routes/attendance');
app.use('/attendance', attendanceRoutes);

//leave route
const leaveRoutes = require('./routes/leave');
app.use('/leave', leaveRoutes);

//admin route
const adminRoutes = require('./routes/admin');
app.use('/admin', adminRoutes);


// Connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
