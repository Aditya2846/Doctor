import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Appointments = () => {
    const { token, user } = useAuth();
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/appointments/patient', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setAppointments(res.data);
            } catch (err) {
                console.error('Error fetching appointments', err);
            }
        };
        fetchAppointments();
    }, [token]);

    const getStatusClass = (status) => {
        switch (status) {
            case 'Accepted': return 'status-accepted';
            case 'Disapproved': return 'status-disapproved';
            default: return 'status-pending';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Accepted': return '🟢 ';
            case 'Disapproved': return '🔴 ';
            default: return '🟡 ';
        }
    };

    return (
        <div className="container">
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3>View Appointments</h3>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Patient Name</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Doctor Name</th>
                            <th>Department</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.length > 0 ? (
                            appointments.map(app => (
                                <tr key={app._id}>
                                    <td>{user?.fullName}</td>
                                    <td>{app.date}</td>
                                    <td>{app.time}</td>
                                    <td>{app.doctorId?.fullName}</td>
                                    <td>{app.department}</td>
                                    <td>
                                        <span className={`status ${getStatusClass(app.status)}`}>
                                            {getStatusIcon(app.status)}{app.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                    No appointments scheduled yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Appointments;
