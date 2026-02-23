import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Calendar, LayoutDashboard, User, ClipboardList, CheckCircle } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', padding: '0.5rem', borderRadius: '0.75rem', color: 'white' }}>
                            <Calendar size={24} />
                        </div>
                        <span className="hero-gradient-text">HealthEase</span>
                    </h2>
                </Link>
            </div>

            <div className="nav-links">
                {/* Public Links */}
                <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>

                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        {user.role === 'Patient' ? (
                            <>
                                <Link to="/apply" className={`nav-link ${isActive('/apply')}`}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <ClipboardList size={18} /> Apply
                                    </div>
                                </Link>
                                <Link to="/appointments" className={`nav-link ${isActive('/appointments')}`}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <LayoutDashboard size={18} /> Appointments
                                    </div>
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link to="/doctor/appointments" className={`nav-link ${isActive('/doctor/appointments')}`}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <LayoutDashboard size={18} /> Dashboard
                                    </div>
                                </Link>
                                <Link to="/doctor/accepted" className={`nav-link ${isActive('/doctor/accepted')}`}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <CheckCircle size={18} /> Accepted
                                    </div>
                                </Link>
                            </>
                        )}

                        <div style={{ height: '24px', width: '1px', background: 'var(--glass-border)' }}></div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ textAlign: 'right', fontSize: '0.875rem' }}>
                                <span style={{ display: 'block', color: 'white', fontWeight: '500' }}>{user.fullName}</span>
                                <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.75rem' }}>{user.role}</span>
                            </div>
                            <button onClick={handleLogout} className="btn" style={{ padding: '0.5rem', width: 'auto', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                                <LogOut size={18} />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link to="/login" className={`nav-link ${isActive('/login')}`}>Login</Link>
                        <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', borderRadius: '0.5rem', textDecoration: 'none', width: 'auto' }}>Register</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
