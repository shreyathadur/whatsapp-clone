import React from 'react';
import { chatService } from '../services/api';
import '../styles/Message.css';

const Message = ({ message, isOwn, onDelete }) => {
    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleDelete = async () => {
        if (window.confirm('Delete message?')) {
            try {
                await chatService.deleteMessage(message.id);
                onDelete();
            } catch (err) {
                console.error('Error deleting message:', err);
            }
        }
    };

    if (message.deleted) return null;

    return (
        <div className={`message-container ${isOwn ? 'own' : 'received'}`}>
            <div className="message-content">
                <div className="message-text">{message.content}</div>
                <div className="message-info">
                    <span className="message-time">{formatTime(message.timestamp)}</span>
                    {isOwn && (
                        <button onClick={handleDelete} className="message-delete-btn" title="Delete">
                            ×
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Message;
