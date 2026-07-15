import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import JobCard from '../../components/JobCard';
import { jobsAPI, appsAPI, isLoggedIn, getUser } from '../../api/client';
import { Search, Filter, Briefcase } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b',
  card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', bgIcon: 'rgba(43,157,78,0.1)', bgLight: 'rgba(43,157,78,0.05)',
};
const TYPES = ['All', 'Full-time', 'Part-time', 'Contract', 'Remote'];

export default function JobsPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [jobs, setJobs]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [query, setQuery]       = useState(searchParams.get('q') || '');
  const [location, setLocation] = useState('');
  const [type, setType]         = useState('All');
  const [applied, setApplied]   = useState({});
  const [applying, setApplying] = useState(null);
  const user = getUser();

  const fetchJobs = async () => {
    setLoading(true);
    const params = {};
    if (query)    params.q        = query;
    if (location) params.location = location;
    if (type !== 'All') params.type = type;
    const data = await jobsAPI.getAll(params);
    setJobs(data);
    setLoading(false);
  };

  useEffect(() => { fetchJobs(); }, [type]);

  const handleSearch = e => { e.preventDefault(); fetchJobs(); };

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

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${C.primary}, ${C.dark})`, paddingTop: 90, paddingBottom: 40 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 28px' }}>
          <h1 style={{ color: '#fff', fontSize: 30, fontWeight: 700, marginBottom: 6 }}>Browse Jobs</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>Find the perfect opportunity for you</p>

          {/* Search bar */}
          <form onSubmit={handleSearch} style={{
            display: 'flex', gap: 8, marginTop: 24, flexWrap: 'wrap',
          }}>
            <div style={{
              flex: 2, minWidth: 220, display: 'flex', alignItems: 'center', gap: 8,
              background: '#fff', borderRadius: 10, padding: '0 14px', height: 44,
            }}>
              <Search size={15} color={C.muted} />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Job title or keyword…"
                style={{ border: 'none', outline: 'none', flex: 1, fontSize: 14, color: C.darkText }} />
            </div>
            <div style={{
              flex: 1, minWidth: 160, display: 'flex', alignItems: 'center', gap: 8,
              background: '#fff', borderRadius: 10, padding: '0 14px', height: 44,
            }}>
              <Filter size={15} color={C.muted} />
              <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Location…"
                style={{ border: 'none', outline: 'none', flex: 1, fontSize: 14, color: C.darkText }} />
            </div>
            <button type="submit" style={{
              background: '#fff', color: C.primary, border: 'none',
              padding: '0 24px', height: 44, borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer',
            }}>Search</button>
          </form>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 28px' }}>
        {/* Type filter chips */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          {TYPES.map(t => (
            <button key={t} onClick={() => setType(t)} style={{
              padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600,
              border: `1px solid ${type === t ? C.primary : C.border}`,
              background: type === t ? C.primary : '#fff',
              color: type === t ? '#fff' : C.muted,
              cursor: 'pointer', transition: 'all 0.15s',
            }}>{t}</button>
          ))}
          <span style={{ marginLeft: 'auto', fontSize: 13, color: C.muted, alignSelf: 'center' }}>
            {loading ? '…' : `${jobs.length} job${jobs.length !== 1 ? 's' : ''} found`}
          </span>
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 16 }}>
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton" style={{ height: 220, borderRadius: 12 }} />)}
          </div>
        ) : jobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <Briefcase size={52} color="rgba(43,157,78,0.2)" style={{ marginBottom: 16 }} />
            <h3 style={{ color: C.darkText, fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No jobs found</h3>
            <p style={{ color: C.muted, fontSize: 14 }}>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 16 }}>
            {jobs.map((job, i) => (
              <div key={job._id} className={`fu fu-${Math.min(i % 4 + 1, 4)}`}>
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
      </div>
    </div>
  );
}
