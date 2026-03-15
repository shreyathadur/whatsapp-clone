import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authService = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
};

export const userService = {
    getAllUsers: () => api.get('/users'),
    searchUsers: (query) => api.get(`/users/search?query=${query}`),
    updateProfile: (userData) => api.put('/users/profile', userData),
};

export const chatService = {
    getChatHistory: (otherUserId) => api.get(`/chat/history/${otherUserId}`),
    deleteMessage: (messageId) => api.delete(`/chat/message/${messageId}`),
    clearChat: (otherUserId) => api.delete(`/chat/clear/${otherUserId}`),
};

export default api;
