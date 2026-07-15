import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { appsAPI, jobsAPI, usersAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, Users, FileText, Clock, TrendingUp } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b', soft: '#8fd6a3',
  page: '#F5F6FA', card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', bgIcon: 'rgba(43,157,78,0.1)', bgLight: 'rgba(43,157,78,0.05)',
  warning: '#F59E0B', danger: '#EF4444', warnBg: 'rgba(245,158,11,0.1)', dangerBg: 'rgba(239,68,68,0.1)',
};

const STATUS_DOT = { 'Pending': '#F59E0B', 'Interview Scheduled': '#2b9d4e', 'Approved': '#10B981', 'Rejected': '#EF4444' };

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats]   = useState(null);
  const [jobs, setJobs]     = useState([]);
  const [recentApps, setRecentApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([appsAPI.stats(), jobsAPI.getAll()])
      .then(([s, j]) => { setStats(s); setJobs(j.slice(0, 5)); })
      .finally(() => setLoading(false));
  }, []);

  const KPI = ({ label, value, icon: Icon, accent, sub }) => (
    <div style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: '16px 20px', position: 'relative', overflow: 'hidden', cursor: 'default', transition: 'transform 0.18s, box-shadow 0.18s' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(43,157,78,0.09)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: accent || C.primary, borderRadius: '12px 0 0 12px' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 500, color: C.muted, textTransform: 'uppercase', letterSpacing: 0.4 }}>{label}</span>
        <div style={{ width: 28, height: 28, borderRadius: 7, background: C.bgIcon, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={14} color={accent || C.primary} />
        </div>
      </div>
      <div style={{ fontSize: 30, fontWeight: 700, color: C.darkText, fontFamily: "'DM Mono', monospace", letterSpacing: '-1px', marginBottom: 4 }}>
        {loading ? '—' : value}
      </div>
      {sub && <div style={{ fontSize: 11, color: C.muted }}>{sub}</div>}
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.page }}>
      <AdminSidebar />
      <div style={{ marginLeft: 240, flex: 1 }}>
        {/* Top bar */}
        <div style={{ background: C.primary, height: 60, padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'fixed', top: 0, left: 240, right: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(31,122,59,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="pulse-dot" />
            <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 500 }}>Admin Dashboard</span>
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
            <h1 style={{ fontSize: 22, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>Welcome, {user?.name?.split(' ')[0]}! 👋</h1>
            <p style={{ fontSize: 13, color: C.muted }}>Here's an overview of your job portal activity.</p>
          </div>

          {/* KPIs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
            <KPI label="Total Jobs"       value={stats?.totalJobs  ?? '—'} icon={Briefcase}  sub="Posted on portal"   />
            <KPI label="Job Seekers"      value={stats?.totalUsers ?? '—'} icon={Users}      sub="Registered users"   />
            <KPI label="Total Applications" value={stats?.totalApps ?? '—'} icon={FileText} sub="All time"            />
            <KPI label="Pending Review"   value={stats?.pending    ?? '—'} icon={Clock}     accent={C.warning} sub="Need attention" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16 }}>
            {/* Recent Jobs */}
            <div style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: C.darkText }}>Recent Job Postings</span>
                <button onClick={() => navigate('/admin/jobs')} style={{ background: 'none', border: 'none', color: C.primary, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Manage All →</button>
              </div>

              {loading ? [...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: 56, borderRadius: 8, marginBottom: 10 }} />) :
                jobs.map(job => (
                  <div key={job._id} onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                    style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '11px 0', borderBottom: `1px solid ${C.border}`, cursor: 'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.background = C.bgLight}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: C.bgIcon, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 800, color: C.primary, flexShrink: 0 }}>
                      {job.company?.charAt(0).toUpperCase()}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.darkText }}>{job.title}</div>
                      <div style={{ fontSize: 11, color: C.muted }}>{job.company} • {job.location}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: 10, fontWeight: 600, color: C.muted }}>{new Date(job.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              }
            </div>

            {/* Quick actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { label: 'Post New Job',      sub: 'Add a new job listing',         to: '/admin/jobs/new',  icon: '➕' },
                { label: 'Manage Jobs',       sub: 'Edit or delete job posts',       to: '/admin/jobs',      icon: '📋' },
                { label: 'View All Users',    sub: 'See all registered job seekers', to: '/admin/users',     icon: '👥' },
              ].map(action => (
                <div key={action.to} onClick={() => navigate(action.to)} style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: '16px 20px', cursor: 'pointer', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 14 }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = C.primary; e.currentTarget.style.background = C.bgLight; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.card; }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: C.bgIcon, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{action.icon}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.darkText }}>{action.label}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>{action.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
