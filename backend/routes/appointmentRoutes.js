const express = require('express');
const { bookAppointment, getPatientAppointments, getDoctorAppointments, updateAppointmentStatus } = require('../controllers/appointmentController');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/book', protect, bookAppointment);
router.get('/patient', protect, getPatientAppointments);
router.get('/doctor', protect, restrictTo('Doctor'), getDoctorAppointments);
router.put('/status', protect, restrictTo('Doctor'), updateAppointmentStatus);

module.exports = router;
