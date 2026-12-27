import { useEffect, useState } from 'react';
import { getAvatar } from '../../api/account.js';
import { useApiResource } from '../../utilities/useApiResource.js';
export default function ProfileAvatar({ profile, identity, compact = false }) {
  const resource = useApiResource(getAvatar, [identity, profile.updatedAt, profile.hasAvatar], { enabled: profile.hasAvatar });
  const [src, setSrc] = useState('');
  useEffect(() => {
    if (!resource.data) { setSrc(''); return undefined; }
    const url = URL.createObjectURL(resource.data); setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [resource.data]);
  return <div><span className={compact ? 'profile-avatar small' : 'profile-avatar'}>{profile.hasAvatar && src ? <img src={src} alt={compact ? '' : 'Your profile'} /> : (profile.displayName || profile.username).slice(0, 2).toUpperCase()}</span>
    {!compact && profile.hasAvatar && resource.error && <button type="button" onClick={resource.reload}>Retry photo</button>}</div>;
}
