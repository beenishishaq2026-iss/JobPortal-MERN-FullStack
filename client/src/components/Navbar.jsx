import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, Menu, X } from 'lucide-react';

const G = '#2b9d4e', GD = '#1f7a3b';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  const navLink = (to, label) => (
    <Link
      key={to}
      to={to}
      onClick={() => setOpen(false)}
      style={{
        color: pathname === to ? '#fff' : 'rgba(255,255,255,0.82)',
        fontWeight: pathname === to ? 600 : 500,
        fontSize: 14,
        textDecoration: 'none',
        padding: '6px 14px',
        borderRadius: 8,
        background: pathname === to ? 'rgba(255,255,255,0.18)' : 'transparent',
        transition: 'background 0.15s',
      }}
    >
      {label}
    </Link>
  );

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
      background: G,
      height: 60, display: 'flex', alignItems: 'center',
      padding: '0 28px', gap: 16,
      boxShadow: '0 2px 8px rgba(31,122,59,0.25)',
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginRight: 16 }}>
        <div style={{
          width: 34, height: 34, background: GD, borderRadius: 9,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
        }}>
          <Briefcase size={18} color="#fff" />
        </div>
        <span style={{ color: '#fff', fontSize: 18, fontWeight: 800, letterSpacing: '-0.4px' }}>
          JobPortal
        </span>
      </Link>

      {/* Desktop Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }} className="desktop-nav">
        {navLink('/', 'Home')}
        {navLink('/jobs', 'Jobs')}
        {user?.role === 'admin'  && navLink('/admin', 'Admin')}
        {user?.role === 'user'   && navLink('/dashboard', 'Dashboard')}
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {!user ? (
          <>
            <Link to="/login" style={{
              color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 500,
              textDecoration: 'none', padding: '6px 14px',
            }}>Login</Link>
            <Link to="/register" style={{
              background: '#fff', color: G, fontSize: 13, fontWeight: 700,
              padding: '7px 16px', borderRadius: 8, textDecoration: 'none',
              boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
            }}>Register</Link>
          </>
        ) : (
          <>
            <div style={{
              width: 34, height: 34, borderRadius: '50%', background: GD,
              border: '2px solid rgba(255,255,255,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: 12, fontWeight: 700, letterSpacing: 0.5,
            }}>
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <span style={{ color: '#fff', fontSize: 13, fontWeight: 500 }}>{user.name}</span>
            <button onClick={handleLogout} style={{
              background: 'rgba(255,255,255,0.15)', color: '#fff', border: 'none',
              fontSize: 13, fontWeight: 500, padding: '6px 14px', borderRadius: 8,
              cursor: 'pointer', transition: 'background 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            >Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
