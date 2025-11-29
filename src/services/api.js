/**
 * API Service Layer
 * Handles all HTTP requests to the backend with JWT authentication
 */
import axios from 'axios';

// Base URL for API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add JWT token to headers
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle 401 errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Token expired or invalid - clear and redirect to login
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Helper function to handle API errors
const handleError = (error) => {
    if (error.response && error.response.data) {
        throw new Error(error.response.data.error || 'An error occurred');
    }
    throw new Error(error.message || 'Network error occurred');
};

// ==================== AUTH APIs ====================

export const register = async (name, email, password) => {
    try {
        const response = await api.post('/api/auth/register', { name, email, password });
        return response.data.data;
    } catch (error) {
        handleError(error);
    }
};

export const login = async (email, password) => {
    try {
        const response = await api.post('/api/auth/login', { email, password });
        return response.data.data;
    } catch (error) {
        handleError(error);
    }
};

export const getCurrentUser = async () => {
    try {
        const response = await api.get('/api/auth/me');
        return response.data.data;
    } catch (error) {
        handleError(error);
    }
};

// ==================== CONTRACT APIs ====================

export const uploadContract = async (file) => {
    try {
        const formData = new FormData();
        formData.append('file', file);

        const response = await api.post('/api/upload-contract', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data.data;
    } catch (error) {
        handleError(error);
    }
};

// Alias for backward compatibility
export const uploadContractFile = uploadContract;


export const analyzeContract = async (contractText) => {
    try {
        const response = await api.post('/api/analyze-contract', {
            contract_text: contractText,
        });
        return response.data.data;
    } catch (error) {
        handleError(error);
    }
};

export const saveContract = async (filename, contractText, analysis, renewalDate = null) => {
    try {
        const response = await api.post('/api/contracts/save', {
            filename,
            contract_text: contractText,
            analysis,
            renewal_date: renewalDate,
        });
        return response.data.data;
    } catch (error) {
        handleError(error);
    }
};

export const getContracts = async () => {
    try {
        const response = await api.get('/api/contracts');
        return response.data.data;
    } catch (error) {
        handleError(error);
    }
};

export const getContractById = async (id) => {
    try {
        const response = await api.get(`/api/contracts/${id}`);
        return response.data.data;
    } catch (error) {
        handleError(error);
    }
};

export const deleteContract = async (id) => {
    try {
        const response = await api.delete(`/api/contracts/${id}`);
        return response.data;
    } catch (error) {
        handleError(error);
    }
};

export const getUpcomingRenewals = async (days = 30) => {
    try {
        const response = await api.get(`/api/contracts/upcoming-renewals?days=${days}`);
        return response.data.data;
    } catch (error) {
        handleError(error);
    }
};

// ==================== EMAIL APIs ====================

export const emailContractReport = async (contractId) => {
    try {
        const response = await api.post(`/api/contracts/${contractId}/email-report`);
        return response.data;
    } catch (error) {
        handleError(error);
    }
};
