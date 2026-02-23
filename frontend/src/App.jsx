import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Apply from './pages/Apply';
import Appointments from './pages/Appointments';
import DoctorLogin from './pages/DoctorLogin';
import DoctorAppointments from './pages/DoctorAppointments';
import AcceptedAppointments from './pages/AcceptedAppointments';

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="container">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/doctor/login" element={<DoctorLogin />} />

          {/* Patient Routes */}
          <Route path="/apply" element={
            <PrivateRoute roles={['Patient']}>
              <Apply />
            </PrivateRoute>
          } />
          <Route path="/appointments" element={
            <PrivateRoute roles={['Patient']}>
              <Appointments />
            </PrivateRoute>
          } />

          {/* Doctor Routes */}
          <Route path="/doctor/appointments" element={
            <PrivateRoute roles={['Doctor']}>
              <DoctorAppointments />
            </PrivateRoute>
          } />
          <Route path="/doctor/accepted" element={
            <PrivateRoute roles={['Doctor']}>
              <AcceptedAppointments />
            </PrivateRoute>
          } />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
