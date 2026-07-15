import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { jobsAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { MapPin, DollarSign, Edit2, Trash2, Users, Plus } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b',
  page: '#F5F6FA', card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', bgIcon: 'rgba(43,157,78,0.1)', bgLight: 'rgba(43,157,78,0.05)',
  danger: '#EF4444', dangerBg: 'rgba(239,68,68,0.1)',
};

export default function ManageJobs() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [confirm, setConfirm]   = useState(null);

  useEffect(() => { jobsAPI.getAll().then(setJobs).finally(() => setLoading(false)); }, []);

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      await jobsAPI.remove(id);
      setJobs(prev => prev.filter(j => j._id !== id));
    } finally { setDeleting(null); setConfirm(null); }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.page }}>
      <AdminSidebar />
      <div style={{ marginLeft: 240, flex: 1 }}>
        {/* Top bar */}
        <div style={{ background: C.primary, height: 60, padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'fixed', top: 0, left: 240, right: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(31,122,59,0.2)' }}>
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 600 }}>Manage Jobs</span>
          <button onClick={() => navigate('/admin/jobs/new')} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fff', color: C.primary, border: 'none', padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            <Plus size={14} /> Post Job
          </button>
        </div>

        <div style={{ padding: '84px 28px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>All Job Postings</h1>
              <p style={{ fontSize: 13, color: C.muted }}>{jobs.length} job{jobs.length !== 1 ? 's' : ''} total</p>
            </div>
          </div>

          {loading ? (
            <div style={{ display: 'grid', gap: 12 }}>
              {[...Array(5)].map((_, i) => <div key={i} className="skeleton" style={{ height: 90, borderRadius: 12 }} />)}
            </div>
          ) : jobs.length === 0 ? (
            <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '60px 0', textAlign: 'center' }}>
              <p style={{ color: C.muted, marginBottom: 16 }}>No jobs posted yet.</p>
              <button onClick={() => navigate('/admin/jobs/new')} style={{ background: C.primary, color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Post First Job</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {jobs.map(job => (
                <div key={job._id} style={{ background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, padding: '16px 20px', display: 'flex', gap: 16, alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: C.primary, borderRadius: '12px 0 0 12px' }} />

                  {/* Company initial */}
                  <div style={{ width: 44, height: 44, borderRadius: 11, background: C.bgIcon, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, fontWeight: 800, color: C.primary, flexShrink: 0 }}>
                    {job.company?.charAt(0).toUpperCase()}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>{job.title}</div>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 12, color: C.muted, fontWeight: 500 }}>{job.company}</span>
                      <span style={{ fontSize: 12, color: C.muted, display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={11} />{job.location}</span>
                      <span style={{ fontSize: 12, color: C.muted, display: 'flex', alignItems: 'center', gap: 3 }}><DollarSign size={11} />PKR {Number(job.salary).toLocaleString()}</span>
                      <span style={{ fontSize: 12, background: C.bgIcon, color: C.dark, padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>{job.type}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    <button onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 14px', borderRadius: 8, border: `1px solid ${C.border}`, background: C.bgLight, color: C.primary, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                      <Users size={13} /> Applicants
                    </button>
                    <button onClick={() => navigate(`/admin/jobs/edit/${job._id}`)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 14px', borderRadius: 8, border: `1px solid ${C.border}`, background: C.bgLight, color: C.primary, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                      <Edit2 size={13} /> Edit
                    </button>
                    <button onClick={() => setConfirm(job._id)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 14px', borderRadius: 8, border: '1px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.06)', color: C.danger, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete confirm modal */}
      {confirm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '32px 36px', maxWidth: 380, width: '90%', textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🗑️</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: C.darkText, marginBottom: 8 }}>Delete Job?</h3>
            <p style={{ fontSize: 14, color: C.muted, marginBottom: 24 }}>This will permanently delete the job and all its applications. This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button onClick={() => setConfirm(null)} style={{ padding: '10px 24px', borderRadius: 8, border: `1px solid ${C.border}`, background: '#fff', color: C.darkText, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => handleDelete(confirm)} disabled={deleting} style={{ padding: '10px 24px', borderRadius: 8, border: 'none', background: C.danger, color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', opacity: deleting ? 0.7 : 1 }}>
                {deleting ? 'Deleting…' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
