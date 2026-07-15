import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { jobsAPI, appsAPI, isLoggedIn, getUser } from '../../api/client';
import { MapPin, DollarSign, Clock, Briefcase, ArrowLeft, CheckCircle } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b',
  card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', bgIcon: 'rgba(43,157,78,0.1)', bgLight: 'rgba(43,157,78,0.05)',
};

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);
  const [applying, setApplying] = useState(false);
  const [msg, setMsg]       = useState('');
  const user = getUser();

  useEffect(() => {
    jobsAPI.getOne(id)
      .then(setJob)
      .catch(() => navigate('/jobs'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleApply = async () => {
    if (!isLoggedIn()) return navigate('/login');
    setApplying(true); setMsg('');
    try {
      await appsAPI.apply(id);
      setApplied(true); setMsg('Application submitted successfully!');
    } catch (err) {
      const e = err?.response?.data?.error;
      if (e === 'Already applied to this job') { setApplied(true); setMsg('You already applied to this job.'); }
      else setMsg(e || 'Failed to apply');
    } finally { setApplying(false); }
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#F5F6FA' }}>
      <Navbar />
      <div style={{ maxWidth: 800, margin: '100px auto', padding: '0 28px' }}>
        {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: 40, borderRadius: 8, marginBottom: 16 }} />)}
      </div>
    </div>
  );

  if (!job) return null;

  return (
    <div style={{ minHeight: '100vh', background: '#F5F6FA' }}>
      <Navbar />
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '90px 28px 60px' }}>

        {/* Back */}
        <button onClick={() => navigate(-1)} style={{
          display: 'flex', alignItems: 'center', gap: 6, background: 'none',
          border: 'none', color: C.muted, fontSize: 14, fontWeight: 500, cursor: 'pointer', marginBottom: 24,
        }}>
          <ArrowLeft size={16} /> Back
        </button>

        {/* Header card */}
        <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: '28px 32px', marginBottom: 20 }}>
          <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{
              width: 60, height: 60, borderRadius: 14, background: C.bgIcon,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, fontWeight: 800, color: C.primary, flexShrink: 0,
            }}>
              {job.company?.charAt(0).toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: 24, fontWeight: 800, color: C.darkText, marginBottom: 4 }}>{job.title}</h1>
              <div style={{ fontSize: 16, color: C.muted, fontWeight: 500, marginBottom: 16 }}>{job.company}</div>

              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                {[
                  { Icon: MapPin, text: job.location },
                  { Icon: DollarSign, text: `PKR ${Number(job.salary).toLocaleString()} / month` },
                  { Icon: Briefcase, text: job.type },
                  { Icon: Clock, text: new Date(job.createdAt).toLocaleDateString() },
                ].map(({ Icon, text }, i) => (
                  <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: C.muted }}>
                    <Icon size={13} color={C.primary} /> {text}
                  </span>
                ))}
              </div>
            </div>

            {/* Apply button */}
            {user?.role !== 'admin' && (
              <div style={{ textAlign: 'right' }}>
                <button onClick={handleApply} disabled={applying || applied} style={{
                  background: applied ? C.bgLight : C.primary,
                  color: applied ? C.primary : '#fff',
                  border: applied ? `1px solid ${C.border}` : 'none',
                  padding: '12px 28px', borderRadius: 10, fontSize: 15, fontWeight: 700,
                  cursor: applying || applied ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  {applied ? <><CheckCircle size={16} /> Applied</> : applying ? 'Applying…' : 'Apply Now'}
                </button>
                {msg && <div style={{ fontSize: 12, color: applied ? C.primary : '#dc2626', marginTop: 8 }}>{msg}</div>}
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, alignItems: 'start' }}>
          <div>
            {/* Description */}
            <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '24px 28px', marginBottom: 16 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: C.darkText, marginBottom: 14 }}>Job Description</h2>
              <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.8, whiteSpace: 'pre-line' }}>{job.description}</p>
            </div>

            {/* Requirements */}
            {job.requirements && (
              <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '24px 28px' }}>
                <h2 style={{ fontSize: 16, fontWeight: 700, color: C.darkText, marginBottom: 14 }}>Requirements</h2>
                <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.8, whiteSpace: 'pre-line' }}>{job.requirements}</p>
              </div>
            )}
          </div>

          {/* Sidebar card */}
          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '22px 24px' }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: C.darkText, marginBottom: 16 }}>Job Overview</h3>
            {[
              ['Posted By', job.createdBy?.name || '—'],
              ['Job Type', job.type],
              ['Location', job.location],
              ['Salary', `PKR ${Number(job.salary).toLocaleString()}`],
              ['Posted', new Date(job.createdAt).toLocaleDateString()],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 14, paddingBottom: 14, borderBottom: `1px solid ${C.border}` }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: C.muted, textTransform: 'uppercase', letterSpacing: 0.5 }}>{k}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: C.darkText }}>{v}</span>
              </div>
            ))}

            {!isLoggedIn() && (
              <button onClick={() => navigate('/login')} style={{
                width: '100%', padding: '10px 0', background: C.primary, color: '#fff',
                border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer',
              }}>Login to Apply</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
