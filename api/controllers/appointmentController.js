const Appointment = require('../models/Appointment');

const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, time, department } = req.body;
        const appointment = new Appointment({
            patientId: req.user._id,
            doctorId,
            date,
            time,
            department,
        });
        await appointment.save();
        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Failed to book appointment' });
    }
};

const getPatientAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ patientId: req.user._id }).populate('doctorId', 'fullName');
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch appointments' });
    }
};

const getDoctorAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ doctorId: req.user._id }).populate('patientId', 'fullName');
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch appointments' });
    }
};

const updateAppointmentStatus = async (req, res) => {
    try {
        const { appointmentId, status } = req.body;
        const appointment = await Appointment.findById(appointmentId);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

        appointment.status = status;
        await appointment.save();
        res.json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update status' });
    }
};

module.exports = { bookAppointment, getPatientAppointments, getDoctorAppointments, updateAppointmentStatus };
