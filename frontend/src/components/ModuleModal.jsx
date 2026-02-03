import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ModuleModal = ({ isOpen, onClose, onSubmit, module, courseId, isLoading }) => {
    const [formData, setFormData] = useState({
        moduleName: '',
        moduleDescription: '',
        order: 0
    });

    const [errors, setErrors] = useState({});

    // Populate form when editing
    useEffect(() => {
        if (module) {
            setFormData({
                moduleName: module.moduleName || '',
                moduleDescription: module.moduleDescription || '',
                order: module.order || 0
            });
        } else {
            setFormData({
                moduleName: '',
                moduleDescription: '',
                order: 0
            });
        }
        setErrors({});
    }, [module, isOpen]);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.moduleName.trim()) {
            newErrors.moduleName = 'Module name is required';
        }

        if (!formData.moduleDescription.trim()) {
            newErrors.moduleDescription = 'Module description is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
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
            const submitData = { ...formData, courseId };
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
                <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-t-2xl flex items-center justify-between">
                    <h2 className="text-2xl font-bold">
                        {module ? 'Edit Module' : 'Create New Module'}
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
                    {/* Module Name */}
                    <div>
                        <label htmlFor="moduleName" className="block text-sm font-semibold text-gray-700 mb-2">
                            Module Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="moduleName"
                            name="moduleName"
                            value={formData.moduleName}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${errors.moduleName ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Enter module name"
                            disabled={isLoading}
                        />
                        {errors.moduleName && (
                            <p className="mt-1 text-sm text-red-500">{errors.moduleName}</p>
                        )}
                    </div>

                    {/* Module Description */}
                    <div>
                        <label htmlFor="moduleDescription" className="block text-sm font-semibold text-gray-700 mb-2">
                            Module Description <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            id="moduleDescription"
                            name="moduleDescription"
                            value={formData.moduleDescription}
                            onChange={handleChange}
                            rows="4"
                            className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none ${errors.moduleDescription ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Enter module description"
                            disabled={isLoading}
                        />
                        {errors.moduleDescription && (
                            <p className="mt-1 text-sm text-red-500">{errors.moduleDescription}</p>
                        )}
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
                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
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
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Saving...' : module ? 'Update Module' : 'Create Module'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ModuleModal;
