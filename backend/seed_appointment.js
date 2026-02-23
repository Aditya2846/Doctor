const mongoose = require('mongoose');
const User = require('./models/User');
const Appointment = require('./models/Appointment');
const dotenv = require('dotenv');

dotenv.config();

const seedAppointment = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');

        const doctor = await User.findOne({ email: 'singhaditya2448@gmail.com' });
        if (!doctor) {
            console.log('Doctor not found! Run seed.js first.');
            process.exit(1);
        }

        let patient = await User.findOne({ email: 'testpatient@example.com' });
        if (!patient) {
            patient = await User.create({
                fullName: 'Test Patient',
                email: 'singhaditya@gmail.com',
                password: '123',
                role: 'Patient'
            });
            console.log('Created test patient');
        }

        // 3. Create Appointment
        await Appointment.create({
            patientId: patient._id,
            doctorId: doctor._id,
            date: '2026-03-01',
            time: '10:00 AM',
            department: 'Cardiology',
            status: 'Pending'
        });

        console.log(`Appointment created for Dr. ${doctor.fullName} from Patient ${patient.fullName}`);
        process.exit();
    } catch (error) {
        console.error('Error seeding appointment:', error);
        process.exit(1);
    }
};

seedAppointment();
