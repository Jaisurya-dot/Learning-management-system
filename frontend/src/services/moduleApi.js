import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/modules';

// Create axios instance
const moduleApi = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Get all modules by course ID
export const getModulesByCourse = async (courseId) => {
    try {
        const response = await moduleApi.get(`/course/${courseId}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch modules' };
    }
};

// Get module by ID
export const getModuleById = async (id) => {
    try {
        const response = await moduleApi.get(`/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch module' };
    }
};

// Create new module
export const createModule = async (moduleData) => {
    try {
        const response = await moduleApi.post('/', moduleData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to create module' };
    }
};

// Update module
export const updateModule = async (id, moduleData) => {
    try {
        const response = await moduleApi.put(`/${id}`, moduleData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to update module' };
    }
};

// Delete module
export const deleteModule = async (id) => {
    try {
        const response = await moduleApi.delete(`/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to delete module' };
    }
};

export default moduleApi;
