import React, { useState, useEffect, useRef } from 'react';
import Message from './Message';
import { chatService } from '../services/api';
import '../styles/ChatWindow.css';

const ChatWindow = ({ selectedUser, messages, onSendMessage, currentUser, onDeleteMessage, onClearChat }) => {
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (newMessage.trim()) {
            onSendMessage(newMessage);
            setNewMessage('');
        }
    };

    const handleClear = async () => {
        if (window.confirm('Are you sure you want to clear this chat?')) {
            try {
                await chatService.clearChat(selectedUser.id);
                onClearChat();
            } catch (err) {
                console.error('Error clearing chat:', err);
            }
        }
    };

    return (
        <div className="chat-window">
            <div className="chat-header">
                <div className="selected-user-info">
                    <img 
                        src={selectedUser.profileImage || 'https://via.placeholder.com/40'} 
                        alt="Profile" 
                        className="avatar" 
                    />
                    <div className="header-user-details">
                        <div className="header-user-name">{selectedUser.name}</div>
                        <div className="header-user-status">Online</div>
                    </div>
                </div>
                <div className="chat-actions">
                    <button onClick={handleClear} className="clear-btn" title="Clear Chat">
                        🗑️
                    </button>
                </div>
            </div>

            <div className="chat-messages">
                {messages.length > 0 ? (
                    messages.map((m, index) => (
                        <Message 
                            key={m.id || index} 
                            message={m} 
                            isOwn={m.senderId === currentUser.id} 
                            onDelete={() => onDeleteMessage(m.id)}
                        />
                    ))
                ) : (
                    <div className="no-messages">No messages yet. Start a conversation!</div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-container">
                <form onSubmit={handleSend} className="chat-input-form">
                    <input 
                        type="text" 
                        placeholder="Type a message" 
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        required
                    />
                    <button type="submit" className="send-btn">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                            <path d="M1.101 21.757L23.8 12.028 1.101 2.3l.011 7.912 13.623 1.816-13.623 1.817-.011 7.912z"></path>
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatWindow;
