import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import HomePage        from './pages/Home/HomePage';
import LoginPage       from './pages/Auth/LoginPage';
import RegisterPage    from './pages/Auth/RegisterPage';
import JobsPage        from './pages/Jobs/JobsPage';
import JobDetailPage   from './pages/Jobs/JobDetailPage';
import DashboardPage   from './pages/Dashboard/DashboardPage';
import MyApplications  from './pages/Dashboard/MyApplications';
import ProfilePage     from './pages/Dashboard/ProfilePage';
import AdminDashboard  from './pages/Admin/AdminDashboard';
import ManageJobs      from './pages/Admin/ManageJobs';
import JobForm         from './pages/Admin/JobForm';
import ApplicantsPage  from './pages/Admin/ApplicantsPage';
import UsersPage       from './pages/Admin/UsersPage';

// Route guards
function RequireAuth({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}
function RequireAdmin({ children }) {
  const { user } = useAuth();
  if (!user)              return <Navigate to="/login"     replace />;
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}
function GuestOnly({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace /> : children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/"         element={<HomePage />} />
          <Route path="/jobs"     element={<JobsPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />

          {/* Guest only */}
          <Route path="/login"    element={<GuestOnly><LoginPage /></GuestOnly>} />
          <Route path="/register" element={<GuestOnly><RegisterPage /></GuestOnly>} />

          {/* User protected */}
          <Route path="/dashboard"    element={<RequireAuth><DashboardPage /></RequireAuth>} />
          <Route path="/applications" element={<RequireAuth><MyApplications /></RequireAuth>} />
          <Route path="/profile"      element={<RequireAuth><ProfilePage /></RequireAuth>} />

          {/* Admin protected */}
          <Route path="/admin"                 element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
          <Route path="/admin/jobs"            element={<RequireAdmin><ManageJobs /></RequireAdmin>} />
          <Route path="/admin/jobs/new"        element={<RequireAdmin><JobForm /></RequireAdmin>} />
          <Route path="/admin/jobs/edit/:id"   element={<RequireAdmin><JobForm /></RequireAdmin>} />
          <Route path="/admin/jobs/:id/applicants" element={<RequireAdmin><ApplicantsPage /></RequireAdmin>} />
          <Route path="/admin/users"           element={<RequireAdmin><UsersPage /></RequireAdmin>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
