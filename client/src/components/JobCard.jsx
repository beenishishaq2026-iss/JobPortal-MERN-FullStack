import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b',
  card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', bgIcon: 'rgba(43,157,78,0.1)',
  bgLight: 'rgba(43,157,78,0.05)',
};

const TYPE_COLORS = {
  'Full-time': { bg: 'rgba(43,157,78,0.08)',    color: '#1f7a3b' },
  'Part-time': { bg: 'rgba(59,130,246,0.08)',   color: '#1d4ed8' },
  'Contract':  { bg: 'rgba(245,158,11,0.08)',   color: '#92400e' },
  'Remote':    { bg: 'rgba(139,92,246,0.08)',   color: '#5b21b6' },
};

export default function JobCard({ job, onApply, applying, applied }) {
  const tc = TYPE_COLORS[job.type] || TYPE_COLORS['Full-time'];

  return (
    <div style={{
      background: C.card, borderRadius: 12, border: `1px solid ${C.border}`,
      padding: '18px 20px', transition: 'transform 0.18s, box-shadow 0.18s',
      cursor: 'default', position: 'relative', overflow: 'hidden',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(43,157,78,0.1)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      {/* Accent bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: C.primary, borderRadius: '12px 0 0 12px' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        {/* Company initial */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10,
            background: C.bgIcon, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 17, fontWeight: 700, color: C.primary, flexShrink: 0,
          }}>
            {job.company?.charAt(0).toUpperCase()}
          </div>
          <div>
            <Link to={`/jobs/${job._id}`} style={{ textDecoration: 'none' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.darkText, marginBottom: 2 }}>{job.title}</div>
            </Link>
            <div style={{ fontSize: 12, color: C.muted, fontWeight: 500 }}>{job.company}</div>
          </div>
        </div>

        {/* Job type badge */}
        <span style={{
          background: tc.bg, color: tc.color, border: `1px solid ${tc.bg}`,
          fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20,
        }}>{job.type}</span>
      </div>

      {/* Meta row */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 14, flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: C.muted }}>
          <MapPin size={12} /> {job.location}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: C.muted }}>
          <DollarSign size={12} /> {Number(job.salary).toLocaleString('en-PK')} / mo
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: C.muted }}>
          <Clock size={12} /> {new Date(job.createdAt).toLocaleDateString()}
        </span>
      </div>

      {/* Description snippet */}
      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.5, marginBottom: 16,
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
      }}>
        {job.description}
      </p>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 10 }}>
        <Link to={`/jobs/${job._id}`} style={{
          flex: 1, textAlign: 'center', padding: '8px 0', borderRadius: 8,
          border: `1px solid ${C.border}`, background: C.bgLight,
          color: C.primary, fontSize: 13, fontWeight: 600, textDecoration: 'none',
          transition: 'all 0.15s',
        }}>View Details</Link>

        {onApply && (
          <button onClick={() => onApply(job._id)} disabled={applying || applied} style={{
            flex: 1, padding: '8px 0', borderRadius: 8, border: 'none',
            background: applied ? 'rgba(43,157,78,0.15)' : C.primary,
            color: applied ? C.primary : '#fff',
            fontSize: 13, fontWeight: 600,
            cursor: applying || applied ? 'not-allowed' : 'pointer',
            opacity: applying ? 0.7 : 1, transition: 'all 0.15s',
          }}>
            {applied ? '✓ Applied' : applying ? 'Applying…' : 'Apply Now'}
          </button>
        )}
      </div>
    </div>
  );
}
