import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import { authAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b', soft: '#8fd6a3',
  page: '#f0fdf4', card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.15)', bgLight: 'rgba(43,157,78,0.05)',
};

const Input = ({ label, ...props }) => (
  <div style={{ marginBottom: 18 }}>
    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.darkText, marginBottom: 6 }}>{label}</label>
    <input {...props} style={{
      width: '100%', height: 44, padding: '0 14px',
      border: `1px solid ${C.border}`, borderRadius: 8,
      fontSize: 14, color: C.darkText, background: C.card,
      outline: 'none', boxSizing: 'border-box', transition: 'all 0.2s',
    }}
      onFocus={e => { e.target.style.borderColor = C.primary; e.target.style.boxShadow = `0 0 0 3px ${C.bgLight}`; }}
      onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = 'none'; }}
    />
  </div>
);

export default function RegisterPage() {
  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault(); setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (form.password.length < 6)       return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      const { token, user } = await authAPI.register({ name: form.name, email: form.email, password: form.password });
      login(token, user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.error || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ background: C.page, minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <div style={{
        display: 'flex', width: '100%', maxWidth: 900,
        background: '#F5F6FA', borderRadius: 24, overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
      }}>
        {/* Sidebar */}
        <div style={{
          width: 320, background: C.primary, padding: 40,
          display: 'flex', flexDirection: 'column', borderRadius: '20px 0 0 20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
            <div style={{ width: 36, height: 36, background: C.dark, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Briefcase size={18} color="#fff" />
            </div>
            <span style={{ color: '#fff', fontSize: 20, fontWeight: 800 }}>JobPortal</span>
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ color: '#fff', fontSize: 24, fontWeight: 700, marginBottom: 12, lineHeight: 1.3 }}>
              Join Thousands of Job Seekers
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, lineHeight: 1.6 }}>
              Create a free account and start your career journey today.
            </p>
            <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['✓  Free forever account', '✓  Upload your resume', '✓  Get hired faster'].map(t => (
                <div key={t} style={{ color: 'rgba(255,255,255,0.9)', fontSize: 13, fontWeight: 500 }}>{t}</div>
              ))}
            </div>
          </div>
          <div style={{ fontSize: 12, color: C.soft }}>© 2025 JobPortal. All rights reserved.</div>
        </div>

        {/* Form */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 56px' }}>
          <div style={{ width: '100%', maxWidth: 360 }}>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>Create Account</h1>
            <p style={{ fontSize: 13, color: C.muted, marginBottom: 28 }}>Get started with JobPortal for free</p>

            <form onSubmit={onSubmit}>
              <Input label="Full Name"     name="name"    type="text"     value={form.name}    onChange={onChange} placeholder="Ali Khan"            required />
              <Input label="Email Address" name="email"   type="email"    value={form.email}   onChange={onChange} placeholder="ali@example.com"      required />
              <Input label="Password"      name="password"type="password" value={form.password}onChange={onChange} placeholder="Min. 6 characters"    required />
              <Input label="Confirm Password" name="confirm" type="password" value={form.confirm} onChange={onChange} placeholder="Repeat password"   required />

              {error && (
                <div style={{ marginBottom: 14, padding: '10px 14px', background: '#fee2e2', color: '#991b1b', borderRadius: 8, fontSize: 13 }}>
                  {error}
                </div>
              )}

              <button type="submit" disabled={loading} style={{
                width: '100%', height: 46, background: C.primary, color: '#fff',
                border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.75 : 1,
                transition: 'background 0.2s', marginBottom: 18,
              }}
                onMouseEnter={e => !loading && (e.currentTarget.style.background = C.dark)}
                onMouseLeave={e => (e.currentTarget.style.background = C.primary)}
              >
                {loading ? 'Creating account…' : 'Create Account'}
              </button>

              <div style={{ textAlign: 'center', fontSize: 13, color: C.muted }}>
                Already have an account?{' '}
                <a href="/login" style={{ color: C.primary, fontWeight: 600, textDecoration: 'none' }}>Sign in</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
