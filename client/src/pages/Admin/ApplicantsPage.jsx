import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { appsAPI, jobsAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, User, CheckCircle, XCircle, Calendar, Clock } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b',
  page: '#F5F6FA', card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', bgIcon: 'rgba(43,157,78,0.1)', bgLight: 'rgba(43,157,78,0.05)',
  warning: '#F59E0B', danger: '#EF4444',
};

const STATUS_CFG = {
  'Pending':             { bg: 'rgba(245,158,11,0.1)',  color: '#92400e', dot: '#F59E0B' },
  'Interview Scheduled': { bg: 'rgba(43,157,78,0.08)',  color: '#1f7a3b', dot: '#2b9d4e' },
  'Approved':            { bg: 'rgba(16,185,129,0.1)',  color: '#065f46', dot: '#10B981' },
  'Rejected':            { bg: 'rgba(239,68,68,0.1)',   color: '#991b1b', dot: '#EF4444' },
};

export default function ApplicantsPage() {
  const { id: jobId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob]           = useState(null);
  const [apps, setApps]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [updating, setUpdating] = useState(null);
  const [filter, setFilter]     = useState('All');

  useEffect(() => {
    Promise.all([jobsAPI.getOne(jobId), appsAPI.forJob(jobId)])
      .then(([j, a]) => { setJob(j); setApps(a); })
      .catch(() => navigate('/admin/jobs'))
      .finally(() => setLoading(false));
  }, [jobId]);

  const handleStatus = async (appId, status) => {
    setUpdating(appId);
    try {
      const updated = await appsAPI.updateStatus(appId, status);
      setApps(prev => prev.map(a => a._id === appId ? { ...a, status: updated.status } : a));
    } finally { setUpdating(null); }
  };

  const FILTERS = ['All', 'Pending', 'Interview Scheduled', 'Approved', 'Rejected'];
  const visible = filter === 'All' ? apps : apps.filter(a => a.status === filter);

  const counts = {
    total:    apps.length,
    pending:  apps.filter(a => a.status === 'Pending').length,
    interview:apps.filter(a => a.status === 'Interview Scheduled').length,
    approved: apps.filter(a => a.status === 'Approved').length,
    rejected: apps.filter(a => a.status === 'Rejected').length,
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.page }}>
      <AdminSidebar />
      <div style={{ marginLeft: 240, flex: 1 }}>
        {/* Top bar */}
        <div style={{
          background: C.primary, height: 60, padding: '0 28px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'fixed', top: 0, left: 240, right: 0, zIndex: 100,
          boxShadow: '0 2px 8px rgba(31,122,59,0.2)',
        }}>
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 600 }}>Applicants</span>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', background: C.dark,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 12, fontWeight: 700,
          }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>

        <div style={{ padding: '84px 28px 40px' }}>

          {/* Back */}
          <button onClick={() => navigate('/admin/jobs')} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'none', border: 'none', color: C.muted,
            fontSize: 14, cursor: 'pointer', marginBottom: 20,
          }}>
            <ArrowLeft size={15} /> Back to Jobs
          </button>

          {/* Job header */}
          {job && (
            <div style={{
              background: C.card, borderRadius: 14, border: `1px solid ${C.border}`,
              padding: '20px 24px', marginBottom: 20,
              display: 'flex', gap: 16, alignItems: 'center',
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 13, background: C.bgIcon,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, fontWeight: 800, color: C.primary, flexShrink: 0,
              }}>
                {job.company?.charAt(0).toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                <h1 style={{ fontSize: 18, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>{job.title}</h1>
                <div style={{ fontSize: 13, color: C.muted }}>{job.company} • {job.location} • PKR {Number(job.salary).toLocaleString()}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: C.darkText, fontFamily: "'DM Mono', monospace" }}>{apps.length}</div>
                <div style={{ fontSize: 12, color: C.muted }}>Applicants</div>
              </div>
            </div>
          )}

          {/* Stat chips */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
            {[
              { label: 'Total',     val: counts.total,     color: C.primary  },
              { label: 'Pending',   val: counts.pending,   color: '#F59E0B'  },
              { label: 'Interview', val: counts.interview, color: C.primary  },
              { label: 'Approved',  val: counts.approved,  color: '#10B981'  },
              { label: 'Rejected',  val: counts.rejected,  color: '#EF4444'  },
            ].map(c => (
              <div key={c.label} style={{
                background: C.card, borderRadius: 10, border: `1px solid ${C.border}`,
                padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: c.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: C.muted }}>{c.label}</span>
                <span style={{ fontSize: 14, fontWeight: 800, color: C.darkText, fontFamily: "'DM Mono', monospace" }}>{c.val}</span>
              </div>
            ))}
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
              }}>{f}</button>
            ))}
          </div>

          {/* Applicant list */}
          {loading ? (
            <div style={{ display: 'grid', gap: 12 }}>
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton" style={{ height: 100, borderRadius: 12 }} />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div style={{
              background: C.card, borderRadius: 14, border: `1px solid ${C.border}`,
              padding: '60px 0', textAlign: 'center',
            }}>
              <User size={44} color="rgba(43,157,78,0.2)" style={{ marginBottom: 12 }} />
              <h3 style={{ fontSize: 16, fontWeight: 600, color: C.darkText, marginBottom: 8 }}>No applicants</h3>
              <p style={{ fontSize: 13, color: C.muted }}>
                {filter === 'All' ? 'No one has applied to this job yet.' : `No ${filter.toLowerCase()} applicants.`}
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 12 }}>
              {visible.map(app => {
                const s = STATUS_CFG[app.status] || STATUS_CFG['Pending'];
                const applicant = app.userId;
                const isUpdating = updating === app._id;

                return (
                  <div key={app._id} style={{
                    background: C.card, borderRadius: 12, border: `1px solid ${C.border}`,
                    padding: '18px 22px', position: 'relative', overflow: 'hidden',
                    transition: 'box-shadow 0.15s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 14px rgba(43,157,78,0.09)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                  >
                    {/* Left accent bar colored by status */}
                    <div style={{
                      position: 'absolute', top: 0, left: 0,
                      width: 3, height: '100%',
                      background: s.dot, borderRadius: '12px 0 0 12px',
                    }} />

                    <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
                      {/* Avatar */}
                      <div style={{
                        width: 46, height: 46, borderRadius: 12, background: C.bgIcon, flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 18, fontWeight: 800, color: C.primary,
                      }}>
                        {applicant?.name?.charAt(0).toUpperCase() || '?'}
                      </div>

                      {/* Info */}
                      <div style={{ flex: 1, minWidth: 180 }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: C.darkText, marginBottom: 3 }}>
                          {applicant?.name || 'Unknown User'}
                        </div>
                        <div style={{ fontSize: 12, color: C.muted, marginBottom: 4 }}>
                          {applicant?.email}
                          {applicant?.phone && ` • ${applicant.phone}`}
                        </div>
                        {applicant?.skills?.length > 0 && (
                          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                            {applicant.skills.slice(0, 4).map(sk => (
                              <span key={sk} style={{
                                background: C.bgIcon, color: C.dark, border: `1px solid ${C.border}`,
                                fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20,
                              }}>{sk}</span>
                            ))}
                            {applicant.skills.length > 4 && (
                              <span style={{ fontSize: 10, color: C.muted, alignSelf: 'center' }}>+{applicant.skills.length - 4}</span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Applied date */}
                      <div style={{ textAlign: 'center', minWidth: 80 }}>
                        <div style={{ fontSize: 10, color: C.muted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>Applied</div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: C.darkText }}>
                          {new Date(app.appliedDate).toLocaleDateString()}
                        </div>
                      </div>

                      {/* Current status badge */}
                      <span style={{
                        background: s.bg, color: s.color,
                        fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20,
                        whiteSpace: 'nowrap', flexShrink: 0,
                      }}>{app.status}</span>

                      {/* Action buttons */}
                      <div style={{ display: 'flex', gap: 6, flexShrink: 0, flexWrap: 'wrap' }}>
                        {app.status !== 'Interview Scheduled' && (
                          <button
                            onClick={() => handleStatus(app._id, 'Interview Scheduled')}
                            disabled={isUpdating}
                            style={{
                              display: 'flex', alignItems: 'center', gap: 5,
                              padding: '6px 12px', borderRadius: 7,
                              border: `1px solid rgba(43,157,78,0.25)`,
                              background: C.bgLight, color: C.primary,
                              fontSize: 12, fontWeight: 600, cursor: 'pointer',
                              opacity: isUpdating ? 0.6 : 1,
                            }}
                          >
                            <Calendar size={12} /> Interview
                          </button>
                        )}
                        {app.status !== 'Approved' && (
                          <button
                            onClick={() => handleStatus(app._id, 'Approved')}
                            disabled={isUpdating}
                            style={{
                              display: 'flex', alignItems: 'center', gap: 5,
                              padding: '6px 12px', borderRadius: 7,
                              border: '1px solid rgba(16,185,129,0.25)',
                              background: 'rgba(16,185,129,0.07)', color: '#065f46',
                              fontSize: 12, fontWeight: 600, cursor: 'pointer',
                              opacity: isUpdating ? 0.6 : 1,
                            }}
                          >
                            <CheckCircle size={12} /> Approve
                          </button>
                        )}
                        {app.status !== 'Rejected' && (
                          <button
                            onClick={() => handleStatus(app._id, 'Rejected')}
                            disabled={isUpdating}
                            style={{
                              display: 'flex', alignItems: 'center', gap: 5,
                              padding: '6px 12px', borderRadius: 7,
                              border: '1px solid rgba(239,68,68,0.2)',
                              background: 'rgba(239,68,68,0.06)', color: '#991b1b',
                              fontSize: 12, fontWeight: 600, cursor: 'pointer',
                              opacity: isUpdating ? 0.6 : 1,
                            }}
                          >
                            <XCircle size={12} /> Reject
                          </button>
                        )}
                      </div>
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
