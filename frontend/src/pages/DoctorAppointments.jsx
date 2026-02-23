import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Check, X, RotateCcw } from 'lucide-react';

const DoctorAppointments = () => {
    const { token } = useAuth();
    const [appointments, setAppointments] = useState([]);

    const fetchAppointments = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/appointments/doctor', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setAppointments(res.data);
        } catch (err) {
            console.error('Error fetching appointments', err);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, [token]);

    const handleStatusChange = async (appointmentId, newStatus) => {
        try {
            await axios.put('http://localhost:5000/api/appointments/status',
                { appointmentId, status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchAppointments();
        } catch (err) {
            console.error('Error updating status', err);
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'Accepted': return 'status-accepted';
            case 'Disapproved': return 'status-disapproved';
            default: return 'status-pending';
        }
    };

    return (
        <div className="container">
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3>View All Appointments</h3>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Patient Name</th>
                            <th>Time</th>
                            <th>Department</th>
                            <th>Status</th>
                            <th>Action (Switch Button)</th>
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
                                        <span className={`status ${getStatusClass(app.status)}`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => handleStatusChange(app._id, app.status === 'Accepted' ? 'Disapproved' : 'Accepted')}
                                                className="btn btn-status"
                                                style={{
                                                    background: app.status === 'Accepted' ? '#ef4444' : '#10b981',
                                                    color: 'white',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.25rem',
                                                    width: 'auto'
                                                }}
                                            >
                                                {app.status === 'Accepted' ? <X size={14} /> : <Check size={14} />}
                                                {app.status === 'Accepted' ? 'Disapprove' : 'Accept'}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                    No appointment requests found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DoctorAppointments;
