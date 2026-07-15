import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import JobCard from '../../components/JobCard';
import { jobsAPI, appsAPI, isLoggedIn, getUser } from '../../api/client';
import { Search, Briefcase, Users, TrendingUp, MapPin } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b', soft: '#8fd6a3',
  card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', bgIcon: 'rgba(43,157,78,0.1)',
};

export default function HomePage() {
  const [jobs, setJobs]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [query, setQuery]       = useState('');
  const [applied, setApplied]   = useState({});
  const [applying, setApplying] = useState(null);
  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    jobsAPI.getAll().then(data => { setJobs(data.slice(0, 6)); setLoading(false); });
  }, []);

  const handleSearch = e => {
    e.preventDefault();
    navigate(`/jobs?q=${encodeURIComponent(query)}`);
  };

  const handleApply = async (jobId) => {
    if (!isLoggedIn()) return navigate('/login');
    setApplying(jobId);
    try {
      await appsAPI.apply(jobId);
      setApplied(prev => ({ ...prev, [jobId]: true }));
    } catch (err) {
      if (err?.response?.data?.error === 'Already applied to this job')
        setApplied(prev => ({ ...prev, [jobId]: true }));
    } finally { setApplying(null); }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F5F6FA' }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        background: `linear-gradient(135deg, ${C.primary} 0%, ${C.dark} 100%)`,
        paddingTop: 120, paddingBottom: 80,
        textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        {[[-80, -80, 300], [null, -60, 200, true], [-60, null, 150, false, true]].map(([t, l, s, r, b], i) => (
          <div key={i} style={{
            position: 'absolute',
            top: b ? undefined : t ?? undefined,
            bottom: b ? l : undefined,
            left: r ? undefined : l ?? undefined,
            right: r ? t : undefined,
            width: s, height: s, borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }} />
        ))}

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 700, margin: '0 auto', padding: '0 20px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(255,255,255,0.15)', borderRadius: 20,
            padding: '5px 14px', marginBottom: 24,
            color: '#fff', fontSize: 12, fontWeight: 600, letterSpacing: 0.5,
          }}>
            <span className="pulse-dot" />
            {jobs.length}+ Active Jobs Available
          </div>

          <h1 style={{ color: '#fff', fontSize: 48, fontWeight: 800, margin: '0 0 16px', lineHeight: 1.15, letterSpacing: '-1px' }}>
            Find Your <span style={{ color: C.soft }}>Dream Job</span><br />Today
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, margin: '0 0 40px', lineHeight: 1.6 }}>
            Browse thousands of job listings from top companies across Pakistan and beyond.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} style={{
            display: 'flex', gap: 0, maxWidth: 520, margin: '0 auto',
            background: '#fff', borderRadius: 12, padding: 6,
            boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
          }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', paddingLeft: 14, gap: 8 }}>
              <Search size={16} color={C.muted} />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Job title, company, or keyword…"
                style={{
                  border: 'none', outline: 'none', flex: 1,
                  fontSize: 14, color: C.darkText, background: 'transparent',
                }}
              />
            </div>
            <button type="submit" style={{
              background: C.primary, color: '#fff', border: 'none',
              padding: '10px 24px', borderRadius: 8, fontSize: 14, fontWeight: 600,
              cursor: 'pointer', flexShrink: 0,
            }}>Search</button>
          </form>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 24, flexWrap: 'wrap' }}>
            {['Software Engineer', 'Frontend Developer', 'Python Developer', 'Backend Developer'].map(t => (
              <button key={t} onClick={() => navigate(`/jobs?q=${encodeURIComponent(t)}`)} style={{
                background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)',
                padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 500, cursor: 'pointer',
              }}>{t}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: '#fff', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '20px 28px', display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { icon: <Briefcase size={20} color={C.primary} />, label: 'Jobs Posted',     val: jobs.length + '+' },
            { icon: <Users size={20} color={C.primary} />,     label: 'Companies',       val: '50+' },
            { icon: <TrendingUp size={20} color={C.primary} />,label: 'Hired This Month', val: '200+' },
            { icon: <MapPin size={20} color={C.primary} />,    label: 'Cities',           val: '10+' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: C.bgIcon, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {s.icon}
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: C.darkText, fontFamily: "'DM Mono', monospace" }}>{s.val}</div>
                <div style={{ fontSize: 12, color: C.muted }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Jobs */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '52px 28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: C.darkText, margin: 0 }}>Latest Jobs</h2>
            <p style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>Fresh opportunities posted recently</p>
          </div>
          <button onClick={() => navigate('/jobs')} style={{
            background: C.bgIcon, color: C.primary, border: `1px solid ${C.border}`,
            padding: '8px 18px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>View All Jobs →</button>
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 16 }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 220, borderRadius: 12 }} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 16 }}>
            {jobs.map((job, i) => (
              <div key={job._id} className={`fu fu-${Math.min(i + 1, 4)}`}>
                <JobCard
                  job={job}
                  onApply={user?.role !== 'admin' ? handleApply : undefined}
                  applying={applying === job._id}
                  applied={applied[job._id]}
                />
              </div>
            ))}
          </div>
        )}

        {!loading && jobs.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: C.muted }}>
            <Briefcase size={48} color="rgba(43,157,78,0.2)" style={{ marginBottom: 16 }} />
            <p style={{ fontSize: 16, fontWeight: 500 }}>No jobs posted yet. Check back soon!</p>
          </div>
        )}
      </section>

      {/* Footer CTA */}
      <section style={{ background: `linear-gradient(135deg, ${C.primary}, ${C.dark})`, padding: '52px 28px', textAlign: 'center' }}>
        <h2 style={{ color: '#fff', fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Ready to Get Hired?</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, marginBottom: 28 }}>
          Create your free account and start applying to top companies today.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/register')} style={{
            background: '#fff', color: C.primary, border: 'none',
            padding: '12px 28px', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer',
          }}>Create Free Account</button>
          <button onClick={() => navigate('/jobs')} style={{
            background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.4)',
            padding: '12px 28px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer',
          }}>Browse All Jobs</button>
        </div>
      </section>
    </div>
  );
}
