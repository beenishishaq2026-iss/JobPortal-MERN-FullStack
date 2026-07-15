import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { jobsAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b',
  page: '#F5F6FA', card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.15)', bgLight: 'rgba(43,157,78,0.05)', bgIcon: 'rgba(43,157,78,0.1)',
};

const inputStyle = {
  width: '100%', height: 44, padding: '0 14px', border: `1px solid ${C.border}`,
  borderRadius: 8, fontSize: 14, color: C.darkText, background: C.card,
  outline: 'none', boxSizing: 'border-box', transition: 'all 0.2s', fontFamily: 'inherit',
};

const Field = ({ label, required, children }) => (
  <div style={{ marginBottom: 20 }}>
    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.darkText, marginBottom: 7 }}>
      {label}{required && <span style={{ color: '#ef4444' }}> *</span>}
    </label>
    {children}
  </div>
);

const TYPES = ['Full-time', 'Part-time', 'Contract', 'Remote'];
const EMPTY = { title: '', company: '', location: '', salary: '', description: '', requirements: '', type: 'Full-time' };

export default function JobForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm]     = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEdit) jobsAPI.getOne(id).then(j => setForm({
      title: j.title, company: j.company, location: j.location,
      salary: j.salary, description: j.description, requirements: j.requirements || '', type: j.type,
    }));
  }, [id]);

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const focus = e => { e.target.style.borderColor = C.primary; e.target.style.boxShadow = `0 0 0 3px ${C.bgLight}`; };
  const blur  = e => { e.target.style.borderColor = C.border;  e.target.style.boxShadow = 'none'; };

  const onSubmit = async e => {
    e.preventDefault(); setError(''); setSaving(true);
    try {
      if (isEdit) await jobsAPI.update(id, form);
      else        await jobsAPI.create(form);
      setSuccess(true);
      setTimeout(() => navigate('/admin/jobs'), 1200);
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to save job');
    } finally { setSaving(false); }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.page }}>
      <AdminSidebar />
      <div style={{ marginLeft: 240, flex: 1 }}>
        {/* Top bar */}
        <div style={{ background: C.primary, height: 60, padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'fixed', top: 0, left: 240, right: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(31,122,59,0.2)' }}>
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 600 }}>{isEdit ? 'Edit Job' : 'Post New Job'}</span>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: C.dark, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700 }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>

        <div style={{ padding: '84px 28px 28px', maxWidth: 780 }}>
          <button onClick={() => navigate('/admin/jobs')} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: C.muted, fontSize: 14, cursor: 'pointer', marginBottom: 24 }}>
            <ArrowLeft size={15} /> Back to Jobs
          </button>

          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>{isEdit ? 'Edit Job Posting' : 'Post a New Job'}</h1>
            <p style={{ fontSize: 13, color: C.muted }}>{isEdit ? 'Update the details of this job listing.' : 'Fill in the details to publish a new job listing.'}</p>
          </div>

          <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, padding: '32px 36px' }}>
            <form onSubmit={onSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
                <Field label="Job Title" required>
                  <input name="title" value={form.title} onChange={onChange} onFocus={focus} onBlur={blur}
                    placeholder="e.g. Senior React Developer" required style={inputStyle} />
                </Field>
                <Field label="Company Name" required>
                  <input name="company" value={form.company} onChange={onChange} onFocus={focus} onBlur={blur}
                    placeholder="e.g. TechCorp Solutions" required style={inputStyle} />
                </Field>
                <Field label="Location" required>
                  <input name="location" value={form.location} onChange={onChange} onFocus={focus} onBlur={blur}
                    placeholder="e.g. Lahore, Pakistan" required style={inputStyle} />
                </Field>
                <Field label="Monthly Salary (PKR)" required>
                  <input name="salary" type="number" value={form.salary} onChange={onChange} onFocus={focus} onBlur={blur}
                    placeholder="e.g. 150000" required min={0} style={inputStyle} />
                </Field>
              </div>

              <Field label="Job Type" required>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {TYPES.map(t => (
                    <label key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 8, border: `1px solid ${form.type === t ? C.primary : C.border}`, background: form.type === t ? C.bgLight : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: form.type === t ? C.primary : C.muted, transition: 'all 0.15s' }}>
                      <input type="radio" name="type" value={t} checked={form.type === t} onChange={onChange} style={{ display: 'none' }} />
                      {t}
                    </label>
                  ))}
                </div>
              </Field>

              <Field label="Job Description" required>
                <textarea name="description" value={form.description} onChange={onChange} onFocus={focus} onBlur={blur}
                  placeholder="Describe the role, responsibilities, and what the candidate will be doing…"
                  required rows={5} style={{ ...inputStyle, height: 'auto', padding: '12px 14px', resize: 'vertical' }} />
              </Field>

              <Field label="Requirements">
                <textarea name="requirements" value={form.requirements} onChange={onChange} onFocus={focus} onBlur={blur}
                  placeholder="List required skills, experience, education, certifications…"
                  rows={4} style={{ ...inputStyle, height: 'auto', padding: '12px 14px', resize: 'vertical' }} />
              </Field>

              {error && (
                <div style={{ marginBottom: 16, padding: '10px 14px', background: '#fee2e2', color: '#991b1b', borderRadius: 8, fontSize: 13 }}>{error}</div>
              )}
              {success && (
                <div style={{ marginBottom: 16, padding: '10px 14px', background: 'rgba(43,157,78,0.08)', color: C.dark, borderRadius: 8, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle size={16} /> {isEdit ? 'Job updated!' : 'Job posted!'} Redirecting…
                </div>
              )}

              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" disabled={saving || success} style={{ background: C.primary, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? 0.75 : 1 }}>
                  {saving ? 'Saving…' : isEdit ? 'Update Job' : 'Post Job'}
                </button>
                <button type="button" onClick={() => navigate('/admin/jobs')} style={{ background: '#fff', color: C.muted, border: `1px solid ${C.border}`, padding: '12px 24px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
