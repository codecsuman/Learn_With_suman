import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Settings, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import ProfileAvatar from './profile/ProfileAvatar.jsx';
import Modal from './Modal.jsx';
import Button from './Button.jsx';

export default function AccountMenu({ admin = false, compact = false, onNavigate, onLogout }) {
  const { account, logout } = useAuth();
  const [open, setOpen] = useState(false);
  if (!account) return null;
  const base = admin ? '/admin' : '';
  const links = <>
    <Link to={`${base}/profile`} onClick={() => { setOpen(false); onNavigate?.(); }}><UserRound size={16} aria-hidden="true" /> My Profile</Link>
    <Link to={`${base}/settings`} onClick={() => { setOpen(false); onNavigate?.(); }}><Settings size={16} aria-hidden="true" /> Settings</Link>
    <ThemeToggle />
    <button type="button" onClick={onLogout ?? logout}>Sign out</button>
  </>;
  if (compact) return <>
    <button type="button" className="account-trigger compact" aria-label="Account menu" title="Account menu" onClick={() => setOpen(true)}><ProfileAvatar compact profile={{ ...account, updatedAt: account.avatarVersion }} identity={`${account.kind}:${account.id}`} /></button>
    <Modal open={open} onClose={() => setOpen(false)} labelledBy="compact-account-title" className="surface-card account-dialog">
      <h2 id="compact-account-title" className="font-semibold">{account.displayName || account.username}</h2><p className="text-sm text-muted">{account.kind === 'owner' ? 'Owner' : 'Learner'}</p>
      <div className="account-menu-panel">{links}</div><Button variant="secondary" onClick={() => setOpen(false)}>Close account menu</Button>
    </Modal>
  </>;
  return <details className="account-menu">
    <summary aria-label="Account menu" title="Account menu" className={compact ? 'account-trigger compact' : 'account-trigger'}>
      <ProfileAvatar compact profile={{ ...account, updatedAt: account.avatarVersion }} identity={`${account.kind}:${account.id}`} />
      {!compact && <span className="min-w-0"><strong className="block truncate">{account.displayName || account.username}</strong><span className="text-xs text-muted">{account.kind === 'owner' ? 'Owner' : 'Learner'}</span></span>}
    </summary>
    <div className="account-menu-panel surface-card">
      {links}
    </div>
  </details>;
}
