import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Shield, Clock, MousePointer2, Activity, Heart, Stethoscope } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero" style={{
                padding: '8rem 2rem',
                textAlign: 'center',
                minHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="hero-glow animate-float"></div>

                <div style={{ position: 'relative', zIndex: 10 }} className="animate-float">
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '2rem', opacity: 0.8 }}>
                        <Activity size={32} className="text-blue-400" />
                        <Heart size={32} className="text-red-400" />
                        <Stethoscope size={32} className="text-green-400" />
                    </div>
                    <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', fontWeight: '800', lineHeight: 1.1 }}>
                        Prescribing <br />
                        <span className="hero-gradient-text">Better Healthcare</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                        Experience the future of medical appointments. AI-driven matching, instant booking, and premium care at your fingertips.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                        <button onClick={() => navigate('/login')} className="btn btn-primary" style={{ width: 'auto', padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                            Get Started
                        </button>
                        <button onClick={() => navigate('/doctor/login')} className="btn" style={{ width: 'auto', padding: '1rem 2.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white' }}>
                            Doctor Portal
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container" style={{ padding: '5rem 2rem' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2.5rem' }}>
                    <span className="hero-gradient-text">Premium Features</span>
                </h2>
                <div className="dashboard-grid card-3d-wrapper">
                    <div className="glass-card card-3d" style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--primary)', marginBottom: '1.5rem', background: 'var(--active-glass)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                            <MousePointer2 size={30} />
                        </div>
                        <h3>One-Click Booking</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Streamlined interface designed for speed and ease of use.</p>
                    </div>
                    <div className="glass-card card-3d" style={{ textAlign: 'center' }}>
                        <div style={{ color: '#8b5cf6', marginBottom: '1.5rem', background: 'rgba(139, 92, 246, 0.15)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                            <Clock size={30} />
                        </div>
                        <h3>Real-Time Slots</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Live availability updates ensure you never double-book.</p>
                    </div>
                    <div className="glass-card card-3d" style={{ textAlign: 'center' }}>
                        <div style={{ color: '#10b981', marginBottom: '1.5rem', background: 'rgba(16, 185, 129, 0.15)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                            <CheckCircle size={30} />
                        </div>
                        <h3>Instant Confirmation</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Receive immediate digital verification of your appointments.</p>
                    </div>
                    <div className="glass-card card-3d" style={{ textAlign: 'center' }}>
                        <div style={{ color: '#f43f5e', marginBottom: '1.5rem', background: 'rgba(244, 63, 94, 0.15)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                            <Shield size={30} />
                        </div>
                        <h3>Bank-Grade Security</h3>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>End-to-end encryption for all your sensitive health data.</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                padding: '4rem 2rem',
                background: 'rgba(15, 23, 42, 0.4)',
                borderTop: '1px solid var(--glass-border)',
                marginTop: '5rem',
                backdropFilter: 'blur(10px)'
            }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
                    <div>
                        <h3 className="hero-gradient-text" style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>HealthEase</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Redefining digital healthcare with aesthetics and performance.</p>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '1rem' }}>Platform</h4>
                        <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                            <li style={{ marginBottom: '0.5rem' }}>Doctors</li>
                            <li style={{ marginBottom: '0.5rem' }}>Patients</li>
                            <li style={{ marginBottom: '0.5rem' }}>Enterprise</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '1rem' }}>Legal</h4>
                        <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                            <li style={{ marginBottom: '0.5rem' }}>Terms</li>
                            <li style={{ marginBottom: '0.5rem' }}>Privacy</li>
                            <li style={{ marginBottom: '0.5rem' }}>Cookies</li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
