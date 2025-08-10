import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/login.js';
import DoctorPortal from './pages/doctorportal.js';
import Administration from './pages/administration.js';
import Reception from './pages/reception.js';
import Patient from './pages/patient.js';
import NursePortal from './pages/nurseportal.js';
import LabTech from './pages/labtech.js';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/doctor" element={<DoctorPortal />} />
        <Route path="/administration" element={<Administration />} />
        <Route path="/reception" element={<Reception />} />
        <Route path="/patient" element={<Patient />} />
        <Route path="/nurse" element={<NursePortal />} />
        <Route path="/labtech" element={<LabTech />} />
      </Routes>
    </Router>
  );
}

export default App;