import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CheckCircle } from 'lucide-react';

const Apply = () => {
    const { token } = useAuth();
    const [doctors, setDoctors] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [selectedDept, setSelectedDept] = useState('');
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const [formData, setFormData] = useState({
        doctorId: '',
        date: '',
        time: '',
    });
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/users/doctors');
                setDoctors(res.data);
                const depts = ['Cardiology', 'Orthopedics', 'Neurology', 'General Medicine'];
                setDepartments(depts);
            } catch (err) {
                console.error('Error fetching doctors', err);
            }
        };
        fetchDoctors();
    }, []);

    useEffect(() => {
        if (selectedDept) {
            setFilteredDoctors(doctors.filter(d => d.department === selectedDept));
        } else {
            setFilteredDoctors([]);
        }
        setFormData(prev => ({ ...prev, doctorId: '' }));
    }, [selectedDept, doctors]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/appointments/book',
                { ...formData, department: selectedDept },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage('Appointment booked successfully! Status: Pending');
            setFormData({ doctorId: '', date: '', time: '' });
            setSelectedDept('');
        } catch (err) {
            setMessage('Error booking appointment');
        }
    };

    return (
        <div className="container">
            <div className="dashboard-grid">
                <div className="card">
                    <h2 style={{ marginBottom: '0.5rem' }}>Application Form</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>Book your slot by selecting a department and doctor.</p>

                    {message && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '1rem',
                            background: 'rgba(16, 185, 129, 0.1)',
                            color: 'var(--success)',
                            borderRadius: '0.5rem',
                            marginBottom: '1rem'
                        }}>
                            <CheckCircle size={18} />
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Select Department</label>
                            <select
                                className="form-input"
                                value={selectedDept}
                                onChange={(e) => setSelectedDept(e.target.value)}
                                required
                            >
                                <option value="">Choose Department</option>
                                {departments.map(dept => (
                                    <option key={dept} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Select Doctor</label>
                            <select
                                className="form-input"
                                value={formData.doctorId}
                                onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                                required
                                disabled={!selectedDept}
                            >
                                <option value="">{selectedDept ? 'Choose Doctor' : 'Select department first'}</option>
                                {filteredDoctors.map(doc => (
                                    <option key={doc._id} value={doc._id}>{doc.fullName}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Select Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Select Time Slot</label>
                            <select
                                className="form-input"
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                required
                            >
                                <option value="">Choose Slot</option>
                                <option value="10:00 AM">10:00 AM</option>
                                <option value="11:00 AM">11:00 AM</option>
                                <option value="12:00 PM">12:00 PM</option>
                                <option value="02:00 PM">02:00 PM</option>
                                <option value="03:00 PM">03:00 PM</option>
                            </select>
                        </div>

                        <button type="submit" className="btn btn-primary">Submit Appointment</button>
                    </form>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card" style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)' }}>
                        <h2>Patient Dashboard</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Welcome to your personalized health portal. Use the form on the left to request a consultation with our specialists.</p>
                    </div>
                    <div className="card">
                        <h4>Application Features</h4>
                        <ul style={{ color: 'var(--text-muted)', fontSize: '0.875rem', paddingLeft: '1.25rem', marginTop: '0.5rem' }}>
                            <li>Dynamic doctor listing based on department.</li>
                            <li>Real-time availability for time slots.</li>
                            <li>Instant tracking in "View Appointments".</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Apply;
