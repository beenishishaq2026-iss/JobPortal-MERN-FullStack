import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { usersAPI } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { Search, Users } from 'lucide-react';

const C = {
  primary: '#2b9d4e', dark: '#1f7a3b',
  page: '#F5F6FA', card: '#FFFFFF', darkText: '#1A1D23', muted: '#6B7280',
  border: 'rgba(43,157,78,0.12)', bgIcon: 'rgba(43,157,78,0.1)', bgLight: 'rgba(43,157,78,0.05)',
};

export default function UsersPage() {
  const { user } = useAuth();
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');

  useEffect(() => { usersAPI.all().then(setUsers).finally(() => setLoading(false)); }, []);

  const visible = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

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
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 600 }}>All Users</span>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', background: C.dark,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 12, fontWeight: 700,
          }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>

        <div style={{ padding: '84px 28px 40px' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: C.darkText, marginBottom: 4 }}>Registered Users</h1>
              <p style={{ fontSize: 13, color: C.muted }}>{users.filter(u => u.role === 'user').length} job seekers registered</p>
            </div>

            {/* Search */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: C.card, border: `1px solid ${C.border}`, borderRadius: 10,
              padding: '0 14px', height: 40, width: 260,
            }}>
              <Search size={14} color={C.muted} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by name or email…"
                style={{ border: 'none', outline: 'none', fontSize: 13, color: C.darkText, background: 'transparent', flex: 1 }}
              />
            </div>
          </div>

          {/* Table */}
          <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
            {/* Table header */}
            <div style={{
              display: 'grid', gridTemplateColumns: '44px 1fr 1fr 160px 120px',
              padding: '12px 20px', background: C.bgLight,
              borderBottom: `1px solid ${C.border}`,
              fontSize: 11, fontWeight: 700, color: C.muted,
              textTransform: 'uppercase', letterSpacing: 0.5,
              gap: 12,
            }}>
              <div>#</div>
              <div>Name</div>
              <div>Email</div>
              <div>Skills</div>
              <div>Joined</div>
            </div>

            {loading ? (
              <div style={{ padding: '16px 20px', display: 'grid', gap: 10 }}>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="skeleton" style={{ height: 48, borderRadius: 8 }} />
                ))}
              </div>
            ) : visible.length === 0 ? (
              <div style={{ padding: '60px 0', textAlign: 'center' }}>
                <Users size={44} color="rgba(43,157,78,0.2)" style={{ marginBottom: 12 }} />
                <p style={{ fontSize: 14, color: C.muted }}>
                  {search ? 'No users match your search.' : 'No users registered yet.'}
                </p>
              </div>
            ) : (
              visible.map((u, idx) => (
                <div key={u._id}
                  style={{
                    display: 'grid', gridTemplateColumns: '44px 1fr 1fr 160px 120px',
                    padding: '14px 20px', gap: 12,
                    borderBottom: `1px solid ${C.border}`,
                    alignItems: 'center', transition: 'background 0.12s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = C.bgLight}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {/* Index */}
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.muted }}>{idx + 1}</div>

                  {/* Name + avatar */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: 9, background: C.bgIcon, flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 13, fontWeight: 800, color: C.primary,
                    }}>
                      {u.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.darkText }}>{u.name}</div>
                      {u.phone && <div style={{ fontSize: 11, color: C.muted }}>{u.phone}</div>}
                    </div>
                  </div>

                  {/* Email */}
                  <div style={{ fontSize: 13, color: C.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {u.email}
                  </div>

                  {/* Skills */}
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {u.skills?.slice(0, 2).map(sk => (
                      <span key={sk} style={{
                        background: C.bgIcon, color: C.dark, border: `1px solid ${C.border}`,
                        fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 20,
                        whiteSpace: 'nowrap',
                      }}>{sk}</span>
                    ))}
                    {(u.skills?.length || 0) > 2 && (
                      <span style={{ fontSize: 10, color: C.muted, alignSelf: 'center' }}>+{u.skills.length - 2}</span>
                    )}
                  </div>

                  {/* Joined date */}
                  <div style={{ fontSize: 12, color: C.muted }}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
