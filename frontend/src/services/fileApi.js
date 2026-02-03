import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/files';

// Create axios instance
const fileApi = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Get all files by module ID
export const getFilesByModule = async (moduleId) => {
    try {
        const response = await fileApi.get(`/module/${moduleId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch files' };
    }
};

// Get file by ID
export const getFileById = async (id) => {
    try {
        const response = await fileApi.get(`/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch file' };
    }
};

// Create new file
export const createFile = async (fileData) => {
    try {
        const response = await fileApi.post('/', fileData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to create file' };
    }
};

// Update file
export const updateFile = async (id, fileData) => {
    try {
        const response = await fileApi.put(`/${id}`, fileData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to update file' };
    }
};

// Delete file
export const deleteFile = async (id) => {
    try {
        const response = await fileApi.delete(`/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to delete file' };
    }
};

export default fileApi;
