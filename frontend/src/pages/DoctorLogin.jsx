import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';

const DoctorLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/users/login', { email, password });

            if (response.data.user.role !== 'Doctor') {
                return setError('Access denied. This login is for doctors only.');
            }

            login(response.data.user, response.data.token);
            navigate('/doctor/appointments');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="auth-container">
            <div className="hero-glow animate-float-delay"></div>
            <div className="glass-card auth-card card-3d">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ background: 'rgba(139, 92, 246, 0.15)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', color: '#8b5cf6' }}>
                        <Stethoscope size={30} />
                    </div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: '800' }}>Doctor Portal</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Secure access for medical professionals</p>
                </div>

                {error && <p style={{ backgroundColor: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1.5rem', textAlign: 'center', border: '1px solid rgba(239, 68, 68, 0.3)' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label style={{ marginLeft: '0.25rem' }}>Doctor Email</label>
                        <input
                            type="email"
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="doctor@health.com"
                        />
                    </div>
                    <div className="form-group">
                        <label style={{ marginLeft: '0.25rem' }}>Password</label>
                        <input
                            type="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Enter your password"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' }}>Login to Dashboard</button>
                </form>
                <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    Not a doctor? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Patient Login</Link>
                </p>
            </div>
        </div>
    );
};

export default DoctorLogin;
