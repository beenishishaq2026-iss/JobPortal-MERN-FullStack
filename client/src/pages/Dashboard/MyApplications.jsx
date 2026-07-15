import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserSidebar from '../../components/UserSidebar';
import { appsAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { FileText, MapPin, DollarSign } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b',
  page: '#F5F6FA', card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', bgIcon: 'rgba(43,157,78,0.1)', bgLight: 'rgba(43,157,78,0.05)',
  warning: '#F59E0B', danger: '#EF4444',
};

const STATUS_CFG = {
  'Pending':             { bg: 'rgba(245,158,11,0.1)', color: '#92400e',   dot: '#F59E0B' },
  'Interview Scheduled': { bg: 'rgba(43,157,78,0.08)', color: '#1f7a3b',   dot: '#2b9d4e' },
  'Approved':            { bg: 'rgba(16,185,129,0.1)', color: '#065f46',   dot: '#10B981' },
  'Rejected':            { bg: 'rgba(239,68,68,0.1)',  color: '#991b1b',   dot: '#EF4444' },
};

export default function MyApplications() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [apps, setApps]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('All');

  useEffect(() => { appsAPI.my().then(setApps).finally(() => setLoading(false)); }, []);

  const FILTERS = ['All', 'Pending', 'Interview Scheduled', 'Approved', 'Rejected'];
  const visible = filter === 'All' ? apps : apps.filter(a => a.status === filter);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.page }}>
      <UserSidebar />
      <div style={{ marginLeft: 240, flex: 1 }}>
        {/* Top bar */}
        <div style={{ background: C.primary, height: 60, padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'fixed', top: 0, left: 240, right: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(31,122,59,0.2)' }}>
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 600 }}>My Applications</span>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#1f7a3b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700 }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>

        <div style={{ padding: '84px 28px 28px' }}>
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>My Applications</h1>
            <p style={{ fontSize: 13, color: C.muted }}>Track all your job applications in one place</p>
          </div>

          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600,
                border: `1px solid ${filter === f ? C.primary : C.border}`,
                background: filter === f ? C.primary : C.card,
                color: filter === f ? '#fff' : C.muted,
                cursor: 'pointer', transition: 'all 0.15s',
              }}>{f}{f !== 'All' ? ` (${apps.filter(a => a.status === f).length})` : ` (${apps.length})`}</button>
            ))}
          </div>

          {/* Cards */}
          {loading ? (
            <div style={{ display: 'grid', gap: 12 }}>
              {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: 100, borderRadius: 12 }} />)}
            </div>
          ) : visible.length === 0 ? (
            <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '60px 0', textAlign: 'center' }}>
              <FileText size={44} color="rgba(43,157,78,0.2)" style={{ marginBottom: 12 }} />
              <h3 style={{ fontSize: 16, fontWeight: 600, color: C.darkText, marginBottom: 8 }}>No applications found</h3>
              <p style={{ fontSize: 13, color: C.muted, marginBottom: 20 }}>
                {filter === 'All' ? "You haven't applied to any jobs yet." : `No ${filter.toLowerCase()} applications.`}
              </p>
              <button onClick={() => navigate('/jobs')} style={{ background: C.primary, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                Browse Jobs
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 12 }}>
              {visible.map(app => {
                const s = STATUS_CFG[app.status] || STATUS_CFG['Pending'];
                const job = app.jobId;
                return (
                  <div key={app._id} style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: '18px 22px', display: 'flex', gap: 16, alignItems: 'center', transition: 'box-shadow 0.15s', position: 'relative', overflow: 'hidden' }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 14px rgba(43,157,78,0.09)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                  >
                    <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: s.dot, borderRadius: '12px 0 0 12px' }} />

                    {/* Company initial */}
                    <div style={{ width: 46, height: 46, borderRadius: 12, background: C.bgIcon, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, color: C.primary, flexShrink: 0 }}>
                      {job?.company?.charAt(0).toUpperCase() || '?'}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>{job?.title || 'Job no longer available'}</div>
                      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                        {job?.company && <span style={{ fontSize: 12, color: C.muted, fontWeight: 500 }}>{job.company}</span>}
                        {job?.location && <span style={{ fontSize: 12, color: C.muted, display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={11} />{job.location}</span>}
                        {job?.salary && <span style={{ fontSize: 12, color: C.muted, display: 'flex', alignItems: 'center', gap: 3 }}><DollarSign size={11} />PKR {Number(job.salary).toLocaleString()}</span>}
                      </div>
                    </div>

                    {/* Right */}
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20, display: 'inline-block', marginBottom: 6 }}>{app.status}</span>
                      <div style={{ fontSize: 11, color: C.muted }}>Applied {new Date(app.appliedDate).toLocaleDateString()}</div>
                      {job && (
                        <button onClick={() => navigate(`/jobs/${job._id}`)} style={{ marginTop: 6, background: 'none', border: 'none', color: C.primary, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>View Job →</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
