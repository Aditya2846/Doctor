const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const doctors = [
    {
        fullName: 'Dr. John Smith',
        email: 'singhaditya2448@gmail.com',
        password: '123',
        role: 'Doctor',
        department: 'Cardiology',
    },
    {
        fullName: 'Dr. Sarah Connor',
        email: 'singhaditya@gmail.com',
        password: '123',
        role: 'Doctor',
        department: 'General Medicine',
    },
    {
        fullName: 'Dr. Mike Ross',
        email: 'singhaditya244@gmail.com',
        password: '123',
        role: 'Doctor',
        department: 'Neurology',
    },
    {
        fullName: 'Dr. Rachel Zane',
        email: 'singhaditya2448@gmail.com',
        password: '123',
        role: 'Doctor',
        department: 'Orthopedics',
    },
    {
        fullName: 'Dr. Aditya Singh',
        email: 'singhaditya2448@gmail.com',
        password: '123',
        role: 'Doctor',
        department: 'Cardiology',
    },
];

const seedDoctors = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB for seeding');

        await User.deleteMany({ role: 'Doctor' });

        for (const doc of doctors) {
            const user = new User(doc);
            await user.save();
            console.log(`Seeded doctor: ${doc.fullName}`);
        }

        console.log('Seeding completed successfully');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedDoctors();
