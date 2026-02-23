import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CalendarCheck } from 'lucide-react';

const AcceptedAppointments = () => {
    const { token } = useAuth();
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/appointments/doctor', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                // Filter for only accepted appointments
                setAppointments(res.data.filter(app => app.status === 'Accepted'));
            } catch (err) {
                console.error('Error fetching appointments', err);
            }
        };
        fetchAppointments();
    }, [token]);

    return (
        <div className="container">
            <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <CalendarCheck style={{ color: 'var(--success)' }} />
                    <h3>Confirmed Appointments</h3>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Patient Name</th>
                            <th>Time Slot</th>
                            <th>Department</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.length > 0 ? (
                            appointments.map(app => (
                                <tr key={app._id}>
                                    <td>{app.patientId?.fullName}</td>
                                    <td>{app.time} ({app.date})</td>
                                    <td>{app.department}</td>
                                    <td>
                                        <span className="status status-accepted">
                                            {app.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No confirmed appointments.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AcceptedAppointments;
