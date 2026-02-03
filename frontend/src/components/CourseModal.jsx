import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CourseModal = ({ isOpen, onClose, onSubmit, course, isLoading }) => {
    const [formData, setFormData] = useState({
        courseName: '',
        courseDescription: '',
        courseImage: '',
        status: 'draft'
    });

    const [errors, setErrors] = useState({});

    // Populate form when editing
    useEffect(() => {
        if (course) {
            setFormData({
                courseName: course.courseName || '',
                courseDescription: course.courseDescription || '',
                courseImage: course.courseImage || '',
                status: course.status || 'draft'
            });
        } else {
            setFormData({
                courseName: '',
                courseDescription: '',
                courseImage: '',
                status: 'draft'
            });
        }
        setErrors({});
    }, [course, isOpen]);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.courseName.trim()) {
            newErrors.courseName = 'Course name is required';
        }

        if (!formData.courseDescription.trim()) {
            newErrors.courseDescription = 'Course description is required';
        }

        if (!formData.courseImage.trim()) {
            newErrors.courseImage = 'Course image URL is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            onSubmit(formData);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slideUp">
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-t-2xl flex items-center justify-between">
                    <h2 className="text-2xl font-bold">
                        {course ? 'Edit Course' : 'Create New Course'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                        disabled={isLoading}
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    {/* Course Name */}
                    <div>
                        <label htmlFor="courseName" className="block text-sm font-semibold text-gray-700 mb-2">
                            Course Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="courseName"
                            name="courseName"
                            value={formData.courseName}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${errors.courseName ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Enter course name"
                            disabled={isLoading}
                        />
                        {errors.courseName && (
                            <p className="mt-1 text-sm text-red-500">{errors.courseName}</p>
                        )}
                    </div>

                    {/* Course Description */}
                    <div>
                        <label htmlFor="courseDescription" className="block text-sm font-semibold text-gray-700 mb-2">
                            Course Description <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            id="courseDescription"
                            name="courseDescription"
                            value={formData.courseDescription}
                            onChange={handleChange}
                            rows="4"
                            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none ${errors.courseDescription ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Enter course description"
                            disabled={isLoading}
                        />
                        {errors.courseDescription && (
                            <p className="mt-1 text-sm text-red-500">{errors.courseDescription}</p>
                        )}
                    </div>

                    {/* Course Image URL */}
                    <div>
                        <label htmlFor="courseImage" className="block text-sm font-semibold text-gray-700 mb-2">
                            Course Image URL <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="courseImage"
                            name="courseImage"
                            value={formData.courseImage}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${errors.courseImage ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="https://example.com/image.jpg"
                            disabled={isLoading}
                        />
                        {errors.courseImage && (
                            <p className="mt-1 text-sm text-red-500">{errors.courseImage}</p>
                        )}
                    </div>

                    {/* Status */}
                    <div>
                        <label htmlFor="status" className="block text-sm font-semibold text-gray-700 mb-2">
                            Status
                        </label>
                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            disabled={isLoading}
                        >
                            <option value="draft">Draft</option>
                            <option value="active">Active</option>
                        </select>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                            disabled={isLoading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Saving...' : course ? 'Update Course' : 'Create Course'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CourseModal;
