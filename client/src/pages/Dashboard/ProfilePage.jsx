import React, { useState, useEffect } from 'react';
import UserSidebar from '../../components/UserSidebar';
import { usersAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { User, Upload, CheckCircle } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b',
  page: '#F5F6FA', card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.15)', bgIcon: 'rgba(43,157,78,0.1)', bgLight: 'rgba(43,157,78,0.05)',
};

const Field = ({ label, children }) => (
  <div style={{ marginBottom: 20 }}>
    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: C.darkText, marginBottom: 7 }}>{label}</label>
    {children}
  </div>
);

const inputStyle = {
  width: '100%', height: 44, padding: '0 14px', border: `1px solid ${C.border}`,
  borderRadius: 8, fontSize: 14, color: C.darkText, background: C.card,
  outline: 'none', boxSizing: 'border-box', transition: 'all 0.2s', fontFamily: 'inherit',
};

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [form, setForm]       = useState({ name: '', phone: '', skills: '', education: '' });
  const [resume, setResume]   = useState(null);
  const [avatar, setAvatar]   = useState(null);
  const [saving, setSaving]   = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    usersAPI.profile().then(p => {
      setProfile(p);
      setForm({ name: p.name || '', phone: p.phone || '', skills: (p.skills || []).join(', '), education: p.education || '' });
    });
  }, []);

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault(); setSaving(true); setSuccess(false);
    try {
      const fd = new FormData();
      fd.append('name',      form.name);
      fd.append('phone',     form.phone);
      fd.append('skills',    form.skills);
      fd.append('education', form.education);
      if (resume) fd.append('resume', resume);
      if (avatar) fd.append('avatar', avatar);
      const updated = await usersAPI.updateProfile(fd);
      setProfile(updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } finally { setSaving(false); }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.page }}>
      <UserSidebar />
      <div style={{ marginLeft: 240, flex: 1 }}>
        {/* Top bar */}
        <div style={{ background: C.primary, height: 60, padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'fixed', top: 0, left: 240, right: 0, zIndex: 100, boxShadow: '0 2px 8px rgba(31,122,59,0.2)' }}>
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 600 }}>My Profile</span>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#1f7a3b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 700 }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>

        <div style={{ padding: '84px 28px 28px', maxWidth: 860 }}>
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>My Profile</h1>
            <p style={{ fontSize: 13, color: C.muted }}>Update your personal information and resume</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, alignItems: 'start' }}>
            {/* Form */}
            <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: '28px 32px' }}>
              <h2 style={{ fontSize: 15, fontWeight: 700, color: C.darkText, marginBottom: 24 }}>Personal Information</h2>
              <form onSubmit={handleSubmit}>
                <Field label="Full Name">
                  <input name="name" value={form.name} onChange={onChange} placeholder="Your full name" style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = C.primary; e.target.style.boxShadow = `0 0 0 3px ${C.bgLight}`; }}
                    onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = 'none'; }}
                  />
                </Field>
                <Field label="Email">
                  <input value={profile?.email || ''} disabled style={{ ...inputStyle, background: '#f9fafb', color: C.muted }} />
                </Field>
                <Field label="Phone Number">
                  <input name="phone" value={form.phone} onChange={onChange} placeholder="+92 300 1234567" style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = C.primary; e.target.style.boxShadow = `0 0 0 3px ${C.bgLight}`; }}
                    onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = 'none'; }}
                  />
                </Field>
                <Field label="Skills (comma separated)">
                  <input name="skills" value={form.skills} onChange={onChange} placeholder="React, Node.js, MongoDB, Python" style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = C.primary; e.target.style.boxShadow = `0 0 0 3px ${C.bgLight}`; }}
                    onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = 'none'; }}
                  />
                </Field>
                <Field label="Education">
                  <textarea name="education" value={form.education} onChange={onChange} placeholder="B.Sc Computer Science, FAST NUCES, 2022" rows={3} style={{ ...inputStyle, height: 'auto', padding: '10px 14px', resize: 'vertical' }}
                    onFocus={e => { e.target.style.borderColor = C.primary; e.target.style.boxShadow = `0 0 0 3px ${C.bgLight}`; }}
                    onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = 'none'; }}
                  />
                </Field>

                {/* Resume upload */}
                <Field label="Resume (PDF)">
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', border: `2px dashed ${C.border}`, borderRadius: 8, cursor: 'pointer', background: C.bgLight, transition: 'border-color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = C.primary}
                    onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
                  >
                    <Upload size={16} color={C.primary} />
                    <span style={{ fontSize: 13, color: C.muted }}>{resume ? resume.name : (profile?.resume ? 'Resume uploaded ✓  – Upload new to replace' : 'Click to upload PDF')}</span>
                    <input type="file" accept=".pdf" onChange={e => setResume(e.target.files[0])} style={{ display: 'none' }} />
                  </label>
                </Field>

                {success && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, padding: '10px 14px', background: 'rgba(43,157,78,0.08)', color: C.dark, borderRadius: 8, fontSize: 13, fontWeight: 500 }}>
                    <CheckCircle size={16} /> Profile updated successfully!
                  </div>
                )}

                <button type="submit" disabled={saving} style={{
                  background: C.primary, color: '#fff', border: 'none',
                  padding: '11px 28px', borderRadius: 8, fontSize: 14, fontWeight: 700,
                  cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? 0.75 : 1,
                }}>
                  {saving ? 'Saving…' : 'Save Changes'}
                </button>
              </form>
            </div>

            {/* Avatar + stats */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Avatar */}
              <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 24, textAlign: 'center' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: C.bgIcon, border: `3px solid ${C.primary}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 30, fontWeight: 800, color: C.primary }}>
                  {profile?.avatar
                    ? <img src={`/${profile.avatar}`} alt="avatar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                    : user?.name?.charAt(0).toUpperCase()
                  }
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.darkText }}>{profile?.name}</div>
                <div style={{ fontSize: 12, color: C.muted, marginBottom: 14 }}>{profile?.email}</div>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 16px', border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12, fontWeight: 600, color: C.primary, cursor: 'pointer', background: C.bgLight }}>
                  <Upload size={13} /> {avatar ? avatar.name.slice(0, 16) + '…' : 'Upload Photo'}
                  <input type="file" accept="image/*" onChange={e => setAvatar(e.target.files[0])} style={{ display: 'none' }} />
                </label>
              </div>

              {/* Skills */}
              {profile?.skills?.length > 0 && (
                <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.darkText, marginBottom: 12 }}>Skills</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {profile.skills.map(s => (
                      <span key={s} style={{ background: C.bgIcon, color: C.dark, border: `1px solid ${C.border}`, fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 20 }}>{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
