import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiLink, FiEdit2, FiSave, FiX, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/common/Avatar';
import Spinner from '../components/common/Spinner';
import { formatDate } from '../utils/helpers';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();

  // Profile edit state
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    website: user?.website || '',
    avatar: user?.avatar || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  // Password change state
  const [editingPassword, setEditingPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const handleProfileChange = (e) => {
    setProfileForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handlePasswordChange = (e) => {
    setPasswordForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!profileForm.name.trim()) {
      toast.error('Name cannot be empty');
      return;
    }
    setSavingProfile(true);
    try {
      const { data } = await authAPI.updateProfile(profileForm);
      updateUser(data.user);
      setEditingProfile(false);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleProfileCancel = () => {
    setProfileForm({
      name: user?.name || '',
      bio: user?.bio || '',
      website: user?.website || '',
      avatar: user?.avatar || '',
    });
    setEditingProfile(false);
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      toast.error('Please fill in all password fields');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    setSavingPassword(true);
    try {
      await authAPI.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setEditingPassword(false);
      toast.success('Password changed successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-serif text-3xl font-bold text-ink-900 dark:text-white mb-8">
        Your Profile
      </h1>

      {/* ── Profile Card ───────────────────────────── */}
      <div className="card p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          <h2 className="font-serif font-semibold text-lg text-ink-900 dark:text-white">
            Personal Information
          </h2>
          {!editingProfile && (
            <button
              onClick={() => setEditingProfile(true)}
              className="btn-ghost text-sm"
            >
              <FiEdit2 size={14} /> Edit
            </button>
          )}
        </div>

        {editingProfile ? (
          <form onSubmit={handleProfileSave} className="space-y-4">
            {/* Avatar URL */}
            <div>
              <label className="label">Avatar URL</label>
              <div className="flex items-center gap-4">
                <Avatar
                  name={profileForm.name}
                  src={profileForm.avatar}
                  size={52}
                  className="flex-shrink-0"
                />
                <input
                  type="url"
                  name="avatar"
                  value={profileForm.avatar}
                  onChange={handleProfileChange}
                  placeholder="https://example.com/your-photo.jpg"
                  className="input-field"
                />
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="label">Full Name *</label>
              <div className="relative">
                <FiUser size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                <input
                  type="text"
                  name="name"
                  value={profileForm.name}
                  onChange={handleProfileChange}
                  placeholder="Your name"
                  className="input-field pl-9"
                  maxLength={50}
                  required
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="label">Bio</label>
              <textarea
                name="bio"
                value={profileForm.bio}
                onChange={handleProfileChange}
                placeholder="Tell readers a little about yourself..."
                rows={3}
                maxLength={300}
                className="input-field resize-none"
              />
              <p className="text-xs text-ink-400 dark:text-ink-500 text-right mt-1">
                {profileForm.bio.length}/300
              </p>
            </div>

            {/* Website */}
            <div>
              <label className="label">Website</label>
              <div className="relative">
                <FiLink size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                <input
                  type="url"
                  name="website"
                  value={profileForm.website}
                  onChange={handleProfileChange}
                  placeholder="https://yourwebsite.com"
                  className="input-field pl-9"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button type="submit" disabled={savingProfile} className="btn-primary text-sm py-2">
                {savingProfile ? <Spinner size="sm" /> : <FiSave size={14} />}
                Save changes
              </button>
              <button
                type="button"
                onClick={handleProfileCancel}
                className="btn-secondary text-sm py-2"
              >
                <FiX size={14} /> Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="flex items-start gap-5">
            <Avatar name={user?.name} src={user?.avatar} size={64} className="flex-shrink-0" />
            <div className="flex-1 min-w-0 space-y-3">
              <div>
                <p className="text-xs text-ink-400 dark:text-ink-500 uppercase tracking-wider mb-0.5">Name</p>
                <p className="font-medium text-ink-900 dark:text-white">{user?.name}</p>
              </div>
              <div>
                <p className="text-xs text-ink-400 dark:text-ink-500 uppercase tracking-wider mb-0.5 flex items-center gap-1">
                  <FiMail size={11} /> Email
                </p>
                <p className="text-ink-700 dark:text-ink-300">{user?.email}</p>
              </div>
              {user?.bio && (
                <div>
                  <p className="text-xs text-ink-400 dark:text-ink-500 uppercase tracking-wider mb-0.5">Bio</p>
                  <p className="text-ink-700 dark:text-ink-300 text-sm leading-relaxed">{user.bio}</p>
                </div>
              )}
              {user?.website && (
                <div>
                  <p className="text-xs text-ink-400 dark:text-ink-500 uppercase tracking-wider mb-0.5 flex items-center gap-1">
                    <FiLink size={11} /> Website
                  </p>
                  <a
                    href={user.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-500 hover:text-accent-600 text-sm"
                  >
                    {user.website}
                  </a>
                </div>
              )}
              <div>
                <p className="text-xs text-ink-400 dark:text-ink-500 uppercase tracking-wider mb-0.5">Member since</p>
                <p className="text-ink-600 dark:text-ink-400 text-sm">{formatDate(user?.createdAt)}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Change Password Card ────────────────────── */}
      <div className="card p-6">
        <div className="flex items-start justify-between mb-6">
          <h2 className="font-serif font-semibold text-lg text-ink-900 dark:text-white flex items-center gap-2">
            <FiLock size={16} className="text-ink-400" /> Password
          </h2>
          {!editingPassword && (
            <button
              onClick={() => setEditingPassword(true)}
              className="btn-ghost text-sm"
            >
              <FiEdit2 size={14} /> Change
            </button>
          )}
        </div>

        {editingPassword ? (
          <form onSubmit={handlePasswordSave} className="space-y-4">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm text-ink-500 dark:text-ink-400">Enter your current password then choose a new one.</p>
              <button
                type="button"
                onClick={() => setShowPasswords((s) => !s)}
                className="text-xs text-ink-400 hover:text-ink-600 flex items-center gap-1"
              >
                {showPasswords ? <FiEyeOff size={12} /> : <FiEye size={12} />}
                {showPasswords ? 'Hide' : 'Show'}
              </button>
            </div>

            {[
              { name: 'currentPassword', label: 'Current Password', placeholder: '••••••••' },
              { name: 'newPassword', label: 'New Password', placeholder: '••••••••' },
              { name: 'confirmPassword', label: 'Confirm New Password', placeholder: '••••••••' },
            ].map(({ name, label, placeholder }) => (
              <div key={name}>
                <label className="label">{label}</label>
                <input
                  type={showPasswords ? 'text' : 'password'}
                  name={name}
                  value={passwordForm[name]}
                  onChange={handlePasswordChange}
                  placeholder={placeholder}
                  className="input-field"
                  required
                />
              </div>
            ))}

            <div className="flex items-center gap-2 pt-2">
              <button type="submit" disabled={savingPassword} className="btn-primary text-sm py-2">
                {savingPassword ? <Spinner size="sm" /> : <FiSave size={14} />}
                Update password
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingPassword(false);
                  setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
                }}
                className="btn-secondary text-sm py-2"
              >
                <FiX size={14} /> Cancel
              </button>
            </div>
          </form>
        ) : (
          <p className="text-sm text-ink-500 dark:text-ink-400">
            Your password was last changed when your account was created or updated. Keep it strong and unique.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
