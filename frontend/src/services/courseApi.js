import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/courses';

// Create axios instance
const courseApi = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Get all courses
export const getAllCourses = async () => {
    try {
        const response = await courseApi.get('/');
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch courses' };
    }
};

// Get course by ID
export const getCourseById = async (id) => {
    try {
        const response = await courseApi.get(`/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to fetch course' };
    }
};

// Create new course
export const createCourse = async (courseData) => {
    try {
        const response = await courseApi.post('/', courseData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to create course' };
    }
};

// Update course
export const updateCourse = async (id, courseData) => {
    try {
        const response = await courseApi.put(`/${id}`, courseData);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to update course' };
    }
};

// Delete course
export const deleteCourse = async (id) => {
    try {
        const response = await courseApi.delete(`/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || { message: 'Failed to delete course' };
    }
};

export default courseApi;
