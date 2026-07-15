import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserSidebar from '../../components/UserSidebar';
import { appsAPI, jobsAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, FileText, CheckCircle, Clock } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b', soft: '#8fd6a3',
  page: '#F5F6FA', card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', borderMed: 'rgba(43,157,78,0.18)',
  bgIcon: 'rgba(43,157,78,0.1)', bgLight: 'rgba(43,157,78,0.05)',
  warning: '#F59E0B', danger: '#EF4444', warnBg: 'rgba(245,158,11,0.1)', dangerBg: 'rgba(239,68,68,0.1)',
};

const STATUS_STYLE = {
  'Pending':            { bg: C.warnBg,  color: '#92400e', label: 'Pending'            },
  'Interview Scheduled':{ bg: C.bgIcon,  color: C.dark,    label: 'Interview Scheduled' },
  'Approved':           { bg: C.bgLight, color: C.dark,    label: 'Approved'            },
  'Rejected':           { bg: C.dangerBg,color: '#991b1b', label: 'Rejected'            },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [apps, setApps]     = useState([]);
  const [jobs, setJobs]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([appsAPI.my(), jobsAPI.getAll()])
      .then(([a, j]) => { setApps(a); setJobs(j.slice(0, 3)); })
      .finally(() => setLoading(false));
  }, []);

  const counts = {
    total:     apps.length,
    pending:   apps.filter(a => a.status === 'Pending').length,
    interview: apps.filter(a => a.status === 'Interview Scheduled').length,
    approved:  apps.filter(a => a.status === 'Approved').length,
  };

  const KPI = ({ label, value, icon: Icon, accent, sub }) => (
    <div style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: '14px 18px', position: 'relative', overflow: 'hidden', transition: 'transform 0.18s, box-shadow 0.18s' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(43,157,78,0.09)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: accent || C.primary, borderRadius: '12px 0 0 12px' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 500, color: C.muted, textTransform: 'uppercase', letterSpacing: 0.4 }}>{label}</span>
        <div style={{ width: 28, height: 28, borderRadius: 7, background: C.bgIcon, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={14} color={accent || C.primary} />
        </div>
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, color: C.darkText, fontFamily: "'DM Mono', monospace", letterSpacing: '-1px', marginBottom: 4 }}>{loading ? '—' : value}</div>
      {sub && <div style={{ fontSize: 11, color: C.muted }}>{sub}</div>}
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.page }}>
      <UserSidebar />
      <div style={{ marginLeft: 240, flex: 1 }}>
        {/* Top Nav */}
        <div style={{
          background: C.primary, height: 60, padding: '0 28px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'fixed', top: 0, left: 240, right: 0, zIndex: 100,
          boxShadow: '0 2px 8px rgba(31,122,59,0.2)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="pulse-dot" />
            <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 500 }}>Job Seeker Dashboard</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: C.dark, border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700 }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span style={{ color: '#fff', fontSize: 13, fontWeight: 500 }}>{user?.name}</span>
          </div>
        </div>

        <div style={{ padding: '84px 28px 28px' }}>
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <p style={{ fontSize: 13, color: C.muted }}>Here's a summary of your job search activity.</p>
          </div>

          {/* KPI Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
            <KPI label="Total Applied"    value={counts.total}     icon={FileText}     sub="All time"          />
            <KPI label="Pending Review"   value={counts.pending}   icon={Clock}        accent={C.warning}  sub="Awaiting response" />
            <KPI label="Interview Calls"  value={counts.interview} icon={Briefcase}    sub="Congratulations!"  />
            <KPI label="Offer Received"   value={counts.approved}  icon={CheckCircle}  sub="You got the job!"  />
          </div>

          {/* Recent applications */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 16 }}>
            <div style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: C.darkText }}>Recent Applications</span>
                <button onClick={() => navigate('/applications')} style={{ background: 'none', border: 'none', color: C.primary, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>View All →</button>
              </div>

              {loading ? [...Array(3)].map((_, i) => <div key={i} className="skeleton" style={{ height: 56, borderRadius: 8, marginBottom: 10 }} />) :
                apps.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '40px 0', color: C.muted }}>
                    <FileText size={36} color="rgba(43,157,78,0.2)" style={{ marginBottom: 10 }} />
                    <p style={{ fontSize: 14 }}>No applications yet.</p>
                    <button onClick={() => navigate('/jobs')} style={{ marginTop: 12, background: C.primary, color: '#fff', border: 'none', padding: '8px 20px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Browse Jobs</button>
                  </div>
                ) : apps.slice(0, 5).map(app => {
                  const s = STATUS_STYLE[app.status] || STATUS_STYLE['Pending'];
                  return (
                    <div key={app._id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
                      <div style={{ width: 36, height: 36, borderRadius: 9, background: C.bgIcon, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: C.primary, flexShrink: 0 }}>
                        {app.jobId?.company?.charAt(0).toUpperCase() || '?'}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: C.darkText, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{app.jobId?.title || 'Job Removed'}</div>
                        <div style={{ fontSize: 11, color: C.muted }}>{app.jobId?.company} • {new Date(app.appliedDate).toLocaleDateString()}</div>
                      </div>
                      <span style={{ background: s.bg, color: s.color, fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 20, flexShrink: 0 }}>{s.label}</span>
                    </div>
                  );
                })
              }
            </div>

            {/* Suggested jobs */}
            <div style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: C.darkText }}>Latest Jobs</span>
                <button onClick={() => navigate('/jobs')} style={{ background: 'none', border: 'none', color: C.primary, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>See All →</button>
              </div>
              {loading ? [...Array(3)].map((_, i) => <div key={i} className="skeleton" style={{ height: 60, borderRadius: 8, marginBottom: 10 }} />) :
                jobs.map(job => (
                  <div key={job._id} onClick={() => navigate(`/jobs/${job._id}`)} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: `1px solid ${C.border}`, cursor: 'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.background = C.bgLight}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <div style={{ width: 36, height: 36, borderRadius: 9, background: C.bgIcon, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: C.primary, flexShrink: 0 }}>
                      {job.company?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.darkText }}>{job.title}</div>
                      <div style={{ fontSize: 11, color: C.muted }}>{job.company} • {job.location}</div>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
