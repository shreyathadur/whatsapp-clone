import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/api';
import '../styles/Profile.css';

const Profile = () => {
    const { user, setUser } = useAuth();
    const [name, setName] = useState(user.name);
    const [status, setStatus] = useState(user.status);
    const [profileImage, setProfileImage] = useState(user.profileImage || '');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess('');
        setError('');
        try {
            const response = await userService.updateProfile({ name, status, profileImage });
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
            setSuccess('Profile updated successfully!');
        } catch (err) {
            setError('Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="profile-page">
            <div className="profile-header">
                <button onClick={() => navigate('/chat')} className="back-btn">← Back</button>
                <h2>Profile</h2>
            </div>
            <div className="profile-card">
                {success && <div className="success-message">{success}</div>}
                {error && <div className="error-message">{error}</div>}
                <div className="profile-image-section">
                    <img 
                        src={profileImage || 'https://via.placeholder.com/150'} 
                        alt="Profile" 
                        className="profile-large-avatar" 
                    />
                    <div className="form-group">
                        <label>Profile Image URL</label>
                        <input 
                            type="text" 
                            value={profileImage}
                            onChange={(e) => setProfileImage(e.target.value)}
                            placeholder="Enter image URL"
                        />
                    </div>
                </div>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label>Your Name</label>
                        <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>About</label>
                        <textarea 
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            maxLength="150"
                        />
                    </div>
                    <button type="submit" disabled={loading} className="update-btn">
                        {loading ? 'Updating...' : 'Save Changes'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Profile;
