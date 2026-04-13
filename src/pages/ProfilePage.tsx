import { ChangeEvent, FormEvent, useMemo, useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useProfile } from '../hooks/useProfile';
import { validateProfileData, truncateAddress, copyToClipboard, generateAvatarUrl } from '../utils/helpers';
import CopyButton from '../components/CopyButton';
import './ProfilePage.css';

type ProfilePageProps = {
  viewAddress?: string;
};

export default function ProfilePage({ viewAddress }: ProfilePageProps) {
  const { publicKey } = useWallet();
  const publicKeyString = useMemo(() => publicKey?.toBase58() ?? '', [publicKey]);
  const profileKey = viewAddress || publicKeyString;
  const isOwnProfile = profileKey && profileKey === publicKeyString;

  const {
    profile,
    status,
    isLoading,
    error,
    saveProfile,
    updateProfileField,
    clearProfile,
  } = useProfile(profileKey, isOwnProfile);

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);

  const walletLabel = profileKey
    ? truncateAddress(profileKey, 6)
    : 'No wallet connected';

  const handleChange = (field: keyof typeof profile) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    updateProfileField(field, event.target.value);
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    const validation = validateProfileData(profile);
    if (!validation.isValid) {
      setFormErrors(validation.errors);
      return;
    }

    const success = saveProfile();
    if (success) {
      setFormErrors({});
    }
  };

  const handleClearProfile = () => {
    if (showClearConfirm) {
      clearProfile();
      setShowClearConfirm(false);
    } else {
      setShowClearConfirm(true);
      window.setTimeout(() => setShowClearConfirm(false), 5000);
    }
  };

  const handleCopyAddress = async () => {
    if (profileKey) {
      await copyToClipboard(profileKey);
    }
  };

  const avatarUrl = generateAvatarUrl(profile.displayName);

  if (isLoading) {
    return (
      <div className="profile-page">
        <div className="profile-loading">Loading profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-page">
        <div className="profile-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div>
          <h1>{profile.displayName}</h1>
          <p className="profile-handle">@{profile.handle.replace(/^@/, '')}</p>
          {!isOwnProfile && <p className="profile-subtitle">Viewing saved wallet profile</p>}
        </div>
        <div className="wallet-id-row">
          <div className="wallet-id">{walletLabel}</div>
          {profileKey && (
            <CopyButton text={profileKey} label="Copy address" />
          )}
        </div>
      </div>

      <div className="profile-grid">
        <section className="profile-preview">
          <div className="profile-banner" />
          <div className="profile-card">
            <img
              className="profile-avatar-image"
              src={avatarUrl}
              alt={profile.displayName}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                const fallback = e.target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'grid';
              }}
            />
            <div className="profile-avatar-fallback" style={{ display: 'none' }}>
              {profile.displayName.charAt(0)}
            </div>
            <div>
              <h2>{profile.displayName}</h2>
              <p className="profile-handle">@{profile.handle.replace(/^@/, '')}</p>
            </div>
          </div>
          <p className="profile-bio">{profile.bio || 'No bio yet'}</p>
          {profile.website ? (
            <a
              className="profile-link"
              href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`}
              target="_blank"
              rel="noreferrer"
            >
              {profile.website}
            </a>
          ) : (
            <p className="profile-link profile-link-empty">No website</p>
          )}
        </section>

        <section className="profile-form-card">
          <div className="profile-form-header">
            <h2>{isOwnProfile ? 'Edit profile' : 'Profile details'}</h2>
            <span className="profile-subtitle">
              {isOwnProfile ? 'Saved to your wallet address.' : 'This profile belongs to another saved wallet.'}
            </span>
          </div>

          {isOwnProfile ? (
            <form className="profile-form" onSubmit={handleSubmit}>
              <label>
                <span>Display name {formErrors.displayName && <span className="field-error">{formErrors.displayName}</span>}</span>
                <input
                  type="text"
                  value={profile.displayName}
                  onChange={handleChange('displayName')}
                  className={formErrors.displayName ? 'input-error' : ''}
                  maxLength={50}
                />
              </label>
              <label>
                <span>Handle {formErrors.handle && <span className="field-error">{formErrors.handle}</span>}</span>
                <input
                  type="text"
                  value={profile.handle}
                  onChange={handleChange('handle')}
                  className={formErrors.handle ? 'input-error' : ''}
                  maxLength={30}
                  pattern="[a-zA-Z0-9_]+"
                />
              </label>
              <label>
                <span>Bio {formErrors.bio && <span className="field-error">{formErrors.bio}</span>}</span>
                <textarea
                  value={profile.bio}
                  onChange={handleChange('bio')}
                  rows={4}
                  className={formErrors.bio ? 'input-error' : ''}
                  maxLength={280}
                />
                <span className="char-count">{profile.bio.length}/280</span>
              </label>
              <label>
                <span>Website {formErrors.website && <span className="field-error">{formErrors.website}</span>}</span>
                <input
                  type="text"
                  value={profile.website}
                  onChange={handleChange('website')}
                  className={formErrors.website ? 'input-error' : ''}
                  placeholder="example.com"
                />
              </label>
              <div className="profile-form-actions">
                <button type="submit" className="save-button">Save profile</button>
                <button
                  type="button"
                  className={`clear-button ${showClearConfirm ? 'confirming' : ''}`}
                  onClick={handleClearProfile}
                >
                  {showClearConfirm ? 'Click again to confirm' : 'Clear profile'}
                </button>
              </div>
              {status && <div className="profile-status">{status}</div>}
            </form>
          ) : (
            <div className="profile-view-only">
              <div className="profile-view-row">
                <span>Display name</span>
                <strong>{profile.displayName}</strong>
              </div>
              <div className="profile-view-row">
                <span>Handle</span>
                <strong>@{profile.handle.replace(/^@/, '')}</strong>
              </div>
              <div className="profile-view-row">
                <span>Bio</span>
                <p>{profile.bio || 'No bio'}</p>
              </div>
              <div className="profile-view-row">
                <span>Website</span>
                <strong>{profile.website || 'No website saved'}</strong>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
