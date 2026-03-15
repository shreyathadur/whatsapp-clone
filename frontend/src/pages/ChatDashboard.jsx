import React, { useState, useEffect, useRef } from 'react';
import SockJS from 'sockjs-client';
import * as StompJs from '@stomp/stompjs';
import { useAuth } from '../context/AuthContext';
import { userService, chatService } from '../services/api';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import '../styles/Chat.css';

const ChatDashboard = () => {
    const { user, logout } = useAuth();
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [stompClient, setStompClient] = useState(null);
    const [connected, setConnected] = useState(false);

    useEffect(() => {
        fetchUsers();
        const socket = new SockJS(import.meta.env.VITE_WS_URL || 'http://localhost:8080/ws');
        
        // Handle different versions of @stomp/stompjs
        const client = StompJs.Stomp ? StompJs.Stomp.over(socket) : StompJs.over(socket);

        // Required for some STOMP versions to properly handle private messages
        client.debug = (str) => console.log('STOMP: ' + str);

        const token = localStorage.getItem('token');
        const headers = {
            'Authorization': `Bearer ${token}`
        };

        client.connect(headers, () => {
            setConnected(true);
            // The destination should match what SimpMessagingTemplate uses: /user/{name}/topic/messages
            // Spring converts convertAndSendToUser(email, "/topic/messages") to /user/topic/messages for the client
            client.subscribe(`/user/topic/messages`, (message) => {
                const receivedMessage = JSON.parse(message.body);
                console.log("Received WS message:", receivedMessage);
                
                // Use a functional update to ensure we're working with the latest state
                setMessages((prev) => {
                    // Check if message already exists (to avoid duplicates from optimistic update)
                    if (prev.some(m => m.id === receivedMessage.id)) return prev;
                    
                    return [...prev, receivedMessage];
                });
            });
        }, (error) => {
            console.error('WebSocket error:', error);
        });

        setStompClient(client);

        return () => {
            if (client) client.disconnect();
        };
    }, [user.email]);

    const fetchUsers = async () => {
        try {
            const response = await userService.getAllUsers();
            setUsers(response.data);
        } catch (err) {
            console.error('Error fetching users:', err);
        }
    };

    const handleUserSelect = async (u) => {
        setSelectedUser(u);
        try {
            const response = await chatService.getChatHistory(u.id);
            setMessages(response.data);
        } catch (err) {
            console.error('Error fetching chat history:', err);
        }
    };

    // Filter messages to show only those between current user and selected user
    const displayedMessages = messages.filter(m => 
        (m.senderId === user.id && m.receiverId === selectedUser?.id) || 
        (m.senderId === selectedUser?.id && m.receiverId === user.id)
    );

    const handleMessageDelete = (messageId) => {
        setMessages((prev) => prev.filter(m => m.id !== messageId));
    };

    const handleChatClear = () => {
        setMessages([]);
    };

    const sendMessage = (content) => {
        if (stompClient && connected && selectedUser) {
            const messageDTO = {
                senderId: user.id,
                receiverId: selectedUser.id,
                content: content
            };
            stompClient.send("/app/send", {}, JSON.stringify(messageDTO));
            
            // Optimistically update UI or wait for response (in this case we update UI since we are the sender)
            // The server doesn't send back to the sender via WS in this implementation, 
            // but we can manually add it to our state or modify backend to broadcast to both.
            // Let's add it manually for immediate feedback.
            setMessages((prev) => [...prev, {
                ...messageDTO,
                timestamp: new Date().toISOString(),
                id: Date.now() // temporary ID
            }]);
        }
    };

    return (
        <div className="chat-dashboard">
            <Sidebar 
                users={users} 
                selectedUser={selectedUser} 
                onUserSelect={handleUserSelect} 
                currentUser={user}
                onLogout={logout}
            />
            {selectedUser ? (
                <ChatWindow 
                    selectedUser={selectedUser} 
                    messages={displayedMessages} 
                    onSendMessage={sendMessage}
                    currentUser={user}
                    onDeleteMessage={handleMessageDelete}
                    onClearChat={handleChatClear}
                />
            ) : (
                <div className="empty-chat">
                    <div className="empty-chat-content">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" />
                        <h1>WhatsApp Web</h1>
                        <p>Send and receive messages without keeping your phone online.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChatDashboard;
