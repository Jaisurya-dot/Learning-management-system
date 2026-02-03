import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const FileModal = ({ isOpen, onClose, onSubmit, file, moduleId, isLoading }) => {
    const [formData, setFormData] = useState({
        fileName: '',
        fileUrl: '',
        fileType: 'other',
        order: 0
    });

    const [errors, setErrors] = useState({});

    // Populate form when editing
    useEffect(() => {
        if (file) {
            setFormData({
                fileName: file.fileName || '',
                fileUrl: file.fileUrl || '',
                fileType: file.fileType || 'other',
                order: file.order || 0
            });
        } else {
            setFormData({
                fileName: '',
                fileUrl: '',
                fileType: 'other',
                order: 0
            });
        }
        setErrors({});
    }, [file, isOpen]);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fileName.trim()) {
            newErrors.fileName = 'File name is required';
        }

        if (!formData.fileUrl.trim()) {
            newErrors.fileUrl = 'File URL is required';
        } else if (!isValidUrl(formData.fileUrl)) {
            newErrors.fileUrl = 'Please enter a valid URL';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const isValidUrl = (string) => {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'order' ? parseInt(value) || 0 : value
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
            const submitData = { ...formData, moduleId };
            onSubmit(submitData);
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
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slideUp">
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-4 rounded-t-2xl flex items-center justify-between">
                    <h2 className="text-2xl font-bold">
                        {file ? 'Edit File' : 'Add New File'}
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
                    {/* File Name */}
                    <div>
                        <label htmlFor="fileName" className="block text-sm font-semibold text-gray-700 mb-2">
                            File Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="fileName"
                            name="fileName"
                            value={formData.fileName}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.fileName ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Enter file name"
                            disabled={isLoading}
                        />
                        {errors.fileName && (
                            <p className="mt-1 text-sm text-red-500">{errors.fileName}</p>
                        )}
                    </div>

                    {/* File URL */}
                    <div>
                        <label htmlFor="fileUrl" className="block text-sm font-semibold text-gray-700 mb-2">
                            File URL <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="fileUrl"
                            name="fileUrl"
                            value={formData.fileUrl}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.fileUrl ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="https://example.com/file.pdf"
                            disabled={isLoading}
                        />
                        {errors.fileUrl && (
                            <p className="mt-1 text-sm text-red-500">{errors.fileUrl}</p>
                        )}
                    </div>

                    {/* File Type */}
                    <div>
                        <label htmlFor="fileType" className="block text-sm font-semibold text-gray-700 mb-2">
                            File Type
                        </label>
                        <select
                            id="fileType"
                            name="fileType"
                            value={formData.fileType}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                            disabled={isLoading}
                        >
                            <option value="pdf">PDF</option>
                            <option value="video">Video</option>
                            <option value="document">Document</option>
                            <option value="image">Image</option>
                            <option value="link">Link</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    {/* Order */}
                    <div>
                        <label htmlFor="order" className="block text-sm font-semibold text-gray-700 mb-2">
                            Display Order
                        </label>
                        <input
                            type="number"
                            id="order"
                            name="order"
                            value={formData.order}
                            onChange={handleChange}
                            min="0"
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                            disabled={isLoading}
                        />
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
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-teal-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Saving...' : file ? 'Update File' : 'Add File'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FileModal;
