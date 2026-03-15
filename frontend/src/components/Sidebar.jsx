import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../services/api';
import '../styles/Sidebar.css';

const Sidebar = ({ users, selectedUser, onUserSelect, currentUser, onLogout }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const filteredUsers = users.filter(u => 
        u.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="current-user-info" onClick={() => navigate('/profile')}>
                    <img 
                        src={currentUser.profileImage || 'https://via.placeholder.com/40'} 
                        alt="Profile" 
                        className="avatar" 
                    />
                    <span>{currentUser.name}</span>
                </div>
                <div className="header-actions">
                    <button onClick={onLogout} className="logout-btn" title="Logout">
                        Logout
                    </button>
                </div>
            </div>

            <div className="sidebar-search">
                <div className="search-container">
                    <input 
                        type="text" 
                        placeholder="Search or start new chat" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="users-list">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map(u => (
                        <div 
                            key={u.id} 
                            className={`user-item ${selectedUser?.id === u.id ? 'active' : ''}`}
                            onClick={() => onUserSelect(u)}
                        >
                            <img 
                                src={u.profileImage || 'https://via.placeholder.com/45'} 
                                alt="Avatar" 
                                className="avatar" 
                            />
                            <div className="user-details">
                                <div className="user-name">{u.name}</div>
                                <div className="user-status">{u.status}</div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="no-users">No users found</div>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
