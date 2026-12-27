import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getProfile, saveProfile, getAccountStats, uploadAvatar, removeAvatar } from '../api/account.js';
import { useApiResource } from '../utilities/useApiResource.js';
import { useUnsavedChanges } from '../utilities/useUnsavedChanges.js';
import ProfileAvatar from '../components/profile/ProfileAvatar.jsx';
import Button from '../components/Button.jsx';

const fields = { displayName: ['Display name', 80], fullName: ['Full name', 100], bio: ['Bio', 1000], location: ['Location', 100], education: ['Education', 160], profession: ['Profession', 160], website: ['Website', 300], githubUrl: ['GitHub profile', 300], linkedinUrl: ['LinkedIn profile', 300] };
export default function ProfilePage() {
  const { account, refresh } = useAuth();
  const identity = `${account.kind}:${account.id}`;
  const resource = useApiResource(getProfile, [identity]);
  const stats = useApiResource(getAccountStats, [identity]);
  const [draft, setDraft] = useState(null);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState('');
  const profile = resource.data?.profile;
  const dirty = editing && profile && (photo || JSON.stringify(draft) !== JSON.stringify(Object.fromEntries(Object.keys(fields).map(key => [key, profile[key] ?? '']))));
  useUnsavedChanges(Boolean(dirty));
  useEffect(() => {
    if (profile && !editing) setDraft(Object.fromEntries(Object.keys(fields).map(key => [key, profile[key] ?? ''])));
  }, [profile, editing]);
  useEffect(() => {
    if (!photo) { setPreview(''); return undefined; }
    const url = URL.createObjectURL(photo); setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);
  async function save(event) {
    event.preventDefault(); setBusy(true); setError(''); setNotice('');
    try {
      // Decode then encode raster pixels, so metadata and appended payloads are discarded.
      if (photo) {
        if (!['image/png', 'image/jpeg', 'image/webp'].includes(photo.type) || photo.size > 2 * 1024 * 1024) throw new Error('Choose a PNG, JPEG or WebP photo no larger than 2 MB.');
        const bitmap = await createImageBitmap(photo);
        try {
          if (bitmap.width > 4096 || bitmap.height > 4096) throw new Error('Photo dimensions must be at most 4096 × 4096.');
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, 512 / Math.max(bitmap.width, bitmap.height));
          canvas.width = Math.max(1, Math.round(bitmap.width * scale)); canvas.height = Math.max(1, Math.round(bitmap.height * scale));
          canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
          if (!blob) throw new Error('Could not prepare this photo.');
          await uploadAvatar(blob);
        } finally { bitmap.close(); }
      }
      await saveProfile(draft);
      setEditing(false); setPhoto(null); setNotice('Profile saved.'); resource.reload(); await refresh(undefined, { background: true });
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }
  async function deletePhoto() {
    if (!window.confirm('Remove your profile photo?')) return;
    setBusy(true); setError('');
    try { await removeAvatar(); resource.reload(); await refresh(undefined, { background: true }); setNotice('Profile photo removed.'); }
    catch (failure) { setError(failure.message); } finally { setBusy(false); }
  }
  if (resource.loading && !profile) return <p role="status">Loading your profile…</p>;
  if (resource.error) return <div role="alert"><p>{resource.error.message}</p><Button onClick={resource.reload}>Retry profile</Button></div>;
  if (!profile || !draft) return <p>No profile information is available.</p>;
  return <div className="account-page">
    <header className="profile-header surface-card">
      <ProfileAvatar profile={profile} identity={identity} />
      <div className="min-w-0"><p className="text-sm text-muted">My Profile · {account.kind === 'owner' ? 'Owner' : 'Learner'}</p><h1>{profile.displayName || profile.username}</h1><p className="text-muted">@{profile.username}</p><p className="break-words">{profile.bio}</p><p className="text-sm text-muted">Member since {new Date(profile.createdAt).toLocaleDateString()}</p></div>
      <Button variant="secondary" onClick={() => { setEditing(true); setNotice(''); }}>Edit Profile</Button>
    </header>
    {notice && <p role="status" className="text-accent">{notice}</p>}{error && <p role="alert" className="text-danger">{error}</p>}
    <section className="settings-section surface-card"><h2>{editing ? 'Edit personal information' : 'Personal information'}</h2>
      {editing ? <form onSubmit={save} className="settings-form">
        {Object.entries(fields).map(([key, [label, max]]) => <label key={key}>{label}{key === 'bio' ? <textarea disabled={busy} aria-label={label} value={draft[key]} maxLength={max} onChange={event => setDraft({ ...draft, [key]: event.target.value })} /> : <input disabled={busy} aria-label={label} type={['website', 'githubUrl', 'linkedinUrl'].includes(key) ? 'url' : 'text'} value={draft[key]} maxLength={max} onChange={event => setDraft({ ...draft, [key]: event.target.value })} />}</label>)}
        <label>Profile photo (PNG, JPEG or WebP; up to 2 MB)<input disabled={busy} type="file" accept="image/png,image/jpeg,image/webp" onChange={event => setPhoto(event.target.files[0] ?? null)} /></label>
        {preview && <img className="photo-preview" src={preview} alt="Selected photo preview" />}
        {profile.hasAvatar && <Button variant="secondary" disabled={busy} onClick={deletePhoto}>Remove profile photo</Button>}
        <div className="settings-actions"><Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save Changes'}</Button><Button variant="secondary" disabled={busy} onClick={() => { if (!dirty || window.confirm('Discard unsaved profile changes?')) { setEditing(false); setPhoto(null); setDraft(Object.fromEntries(Object.keys(fields).map(key => [key, profile[key] ?? '']))); } }}>Cancel</Button></div>
      </form> : <dl className="profile-information">{Object.entries(fields).filter(([key]) => profile[key]).map(([key, [label]]) => <div key={key}><dt>{label}</dt><dd>{profile[key]}</dd></div>)}</dl>}
    </section>
    <section className="settings-section surface-card"><h2>Your learning</h2>
      {stats.loading ? <p role="status">Loading learning activity…</p> : stats.error ? <div role="alert"><p>{stats.error.message}</p><Button onClick={stats.reload}>Retry activity</Button></div> : stats.data && <>
        <dl className="profile-stats">{[['Completed questions', 'completedQuestions'], ['Completed topics', 'completedTopics'], ['Favorites', 'favorites'], ['Notes', 'notes'], ['Reviewed items', 'reviewed']].map(([label, key]) => <div key={key}><dt>{label}</dt><dd>{stats.data[key]}</dd></div>)}</dl>
        <h3>Recently updated study items</h3>{stats.data.activity.length ? <ul className="activity-list">{stats.data.activity.map((item, index) => <li key={index}><Link to={item.href}>{item.label}</Link><span className="text-sm text-muted">{new Date(item.updatedAt).toLocaleDateString()} · {item.done ? 'Completed' : 'In progress'}</span></li>)}</ul> : <p className="text-muted">Complete a topic or save a study item to see your activity here.</p>}
      </>}
    </section>
  </div>;
}
