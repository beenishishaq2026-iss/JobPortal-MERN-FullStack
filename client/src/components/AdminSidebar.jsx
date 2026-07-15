import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FaBriefcase, FaChartBar, FaUsers, FaSignOutAlt, FaPlusCircle, FaClipboardList,
} from 'react-icons/fa';

const G = '#2b9d4e', GD = '#1f7a3b', BORDER = '#174f28';

const SECTIONS = [
  {
    heading: 'OVERVIEW',
    items: [
      { to: '/admin',       Icon: FaChartBar,     label: 'Dashboard'     },
    ],
  },
  {
    heading: 'JOB MANAGEMENT',
    items: [
      { to: '/admin/jobs',      Icon: FaBriefcase,    label: 'Manage Jobs'   },
      { to: '/admin/jobs/new',  Icon: FaPlusCircle,   label: 'Post New Job'  },
    ],
  },
  {
    heading: 'PEOPLE',
    items: [
      { to: '/admin/users', Icon: FaUsers,         label: 'All Users'     },
    ],
  },
];

export default function AdminSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <aside style={{
      position: 'fixed', top: 0, left: 0,
      width: 240, height: '100vh',
      background: G, zIndex: 10000,
      display: 'flex', flexDirection: 'column',
      overflowY: 'auto', borderRight: `3px solid ${BORDER}`,
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{
        height: 60, minHeight: 60, display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 16px', flexShrink: 0,
      }}>
        <div style={{
          width: 36, height: 36, background: GD, borderRadius: 9,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          fontSize: 17, color: '#fff',
        }}>
          <FaBriefcase />
        </div>
        <span style={{ color: '#fff', fontSize: 19, fontWeight: 800, letterSpacing: '-0.4px' }}>
          JobPortal
        </span>
      </div>

      <div style={{ padding: '4px 12px 10px' }}>
        <span style={{
          background: 'rgba(255,255,255,0.2)', color: '#fff',
          fontSize: 10, fontWeight: 700, padding: '2px 10px',
          borderRadius: 20, letterSpacing: 1, textTransform: 'uppercase',
        }}>Admin Panel</span>
      </div>

      <div style={{ flex: 1, padding: '4px 0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          {SECTIONS.map((sec, si) => (
            <div key={si}>
              <p style={{
                fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase', letterSpacing: '1px',
                padding: '14px 16px 6px', margin: 0,
              }}>{sec.heading}</p>
              {sec.items.map((item, ii) => (
                <NavLink key={ii} to={item.to} end={item.to === '/admin'} style={({ isActive }) => ({
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '9px 12px', margin: '2px 8px', borderRadius: 8,
                  background: isActive ? 'rgba(255,255,255,0.22)' : 'transparent',
                  color: isActive ? '#fff' : 'rgba(255,255,255,0.82)',
                  fontSize: 13.5, fontWeight: isActive ? 600 : 500,
                  textDecoration: 'none', cursor: 'pointer', transition: 'background 0.15s',
                })}
                  onMouseEnter={e => { if (e.currentTarget.getAttribute('aria-current') !== 'page') e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
                  onMouseLeave={e => { if (e.currentTarget.getAttribute('aria-current') !== 'page') e.currentTarget.style.background = 'transparent'; }}
                >
                  <item.Icon style={{ fontSize: 14, flexShrink: 0, opacity: 0.9 }} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 8 }}>
          <div style={{ padding: '8px 12px', margin: '2px 8px' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Administrator</div>
          </div>
          <div
            onClick={handleLogout}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 12px', margin: '2px 8px', borderRadius: 8,
              color: 'rgba(255,255,255,0.65)', fontSize: 13.5, fontWeight: 500,
              cursor: 'pointer', transition: 'background 0.15s',
            }}
          >
            <FaSignOutAlt style={{ fontSize: 14, flexShrink: 0 }} />
            Logout
          </div>
        </div>
      </div>
    </aside>
  );
}
