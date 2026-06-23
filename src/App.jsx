import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import Login from './components/Login';
import Layout from './components/Layout';

// Pages
import Dashboard from './pages/Dashboard';
import ClassManagement from './pages/ClassManagement';
import SubjectManagement from './pages/SubjectManagement';
import StudentManagement from './pages/StudentManagement';
import ExamManagement from './pages/ExamManagement';
import MarksManagement from './pages/MarksManagement';
import ResultManagement from './pages/ResultManagement';
import Transcript from './pages/Transcript';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('srs_auth_token');
  });

  const handleLogout = () => {
    localStorage.removeItem('srs_auth_token');
    setIsAuthenticated(false);
    toast.info('Logged out successfully');
  };

  if (!isAuthenticated) {
    return (
      <>
        <Login setAuth={setIsAuthenticated} />
        <ToastContainer position="bottom-right" autoClose={3000} />
      </>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout handleLogout={handleLogout} />}>
          <Route index element={<Dashboard />} />
          <Route path="classes" element={<ClassManagement />} />
          <Route path="subjects" element={<SubjectManagement />} />
          <Route path="students" element={<StudentManagement />} />
          <Route path="exams" element={<ExamManagement />} />
          <Route path="marks" element={<MarksManagement />} />
          <Route path="results" element={<ResultManagement />} />
          <Route path="transcript/:studentId" element={<Transcript />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
