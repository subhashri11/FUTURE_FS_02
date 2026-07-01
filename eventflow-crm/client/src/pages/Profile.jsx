import { useState } from 'react';
import { toast } from 'react-toastify';
import { LuMail, LuUser, LuLock } from 'react-icons/lu';
import useAuth from '../hooks/useAuth';
import authService from '../services/authService';
import { getInitials } from '../utils/format';
import '../styles/Profile.css';

const Profile = () => {
  const { admin, updateAdmin } = useAuth();
  const [form, setForm] = useState({
    name: admin?.name || '',
    email: admin?.email || '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (form.password && form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (form.password && form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      const payload = { name: form.name.trim(), email: form.email.trim() };
      if (form.password) payload.password = form.password;

      const updated = await authService.updateProfile(payload);
      updateAdmin(updated);
      setForm((prev) => ({ ...prev, password: '', confirmPassword: '' }));
      toast.success('Profile updated successfully');
    } catch (error) {
      const message = error.response?.data?.message || 'Could not update profile.';
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Profile</h1>
          <p>Manage your admin account details.</p>
        </div>
      </div>

      <div className="profile-grid">
        <div className="card profile-summary">
          <div className="profile-avatar">{getInitials(admin?.name || 'Admin')}</div>
          <h3>{admin?.name}</h3>
          <p>{admin?.email}</p>
          <span className="profile-tag">Administrator</span>
        </div>

        <div className="card profile-form-card">
          <h4>Account Details</h4>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <div className="input-icon-wrap">
                  <LuUser size={16} className="input-icon" />
                  <input
                    id="name" name="name" className={`form-control ${errors.name ? 'error' : ''}`}
                    value={form.name} onChange={handleChange}
                  />
                </div>
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-icon-wrap">
                  <LuMail size={16} className="input-icon" />
                  <input
                    id="email" name="email" type="email" className={`form-control ${errors.email ? 'error' : ''}`}
                    value={form.email} onChange={handleChange}
                  />
                </div>
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">New Password</label>
                <div className="input-icon-wrap">
                  <LuLock size={16} className="input-icon" />
                  <input
                    id="password" name="password" type="password" className={`form-control ${errors.password ? 'error' : ''}`}
                    value={form.password} onChange={handleChange} placeholder="Leave blank to keep current"
                  />
                </div>
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm New Password</label>
                <div className="input-icon-wrap">
                  <LuLock size={16} className="input-icon" />
                  <input
                    id="confirmPassword" name="confirmPassword" type="password"
                    className={`form-control ${errors.confirmPassword ? 'error' : ''}`}
                    value={form.confirmPassword} onChange={handleChange} placeholder="Re-enter new password"
                  />
                </div>
                {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-accent" disabled={saving}>
                {saving ? 'Saving…' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
