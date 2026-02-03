import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft, Plus, Edit2, Trash2, ChevronDown, ChevronRight,
    FileText, Video, Image, Link as LinkIcon, File as FileIcon
} from 'lucide-react';
import { toast } from 'react-toastify';
import { getCourseById } from '../services/courseApi';
import { getModulesByCourse, createModule, updateModule, deleteModule } from '../services/moduleApi';
import { getFilesByModule, createFile, updateFile, deleteFile } from '../services/fileApi';
import ModuleModal from './ModuleModal';
import FileModal from './FileModal';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [modules, setModules] = useState([]);
    const [moduleFiles, setModuleFiles] = useState({});
    const [expandedModules, setExpandedModules] = useState({});
    const [loading, setLoading] = useState(true);

    // Module modal state
    const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
    const [selectedModule, setSelectedModule] = useState(null);
    const [isModuleSubmitting, setIsModuleSubmitting] = useState(false);

    // File modal state
    const [isFileModalOpen, setIsFileModalOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [currentModuleId, setCurrentModuleId] = useState(null);
    const [isFileSubmitting, setIsFileSubmitting] = useState(false);

    useEffect(() => {
        if (id) {
            fetchCourseData();
        }
    }, [id]);

    const fetchCourseData = async () => {
        try {
            setLoading(true);
            const courseData = await getCourseById(id);
            setCourse(courseData.course);
            await fetchModules();
        } catch (error) {
            toast.error(error.message || 'Failed to fetch course data');
            console.error('Error fetching course:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchModules = async () => {
        try {
            const data = await getModulesByCourse(id);
            setModules(data.modules || []);

            // Fetch files for each module
            for (const module of data.modules || []) {
                await fetchFilesForModule(module._id);
            }
        } catch (error) {
            toast.error(error.message || 'Failed to fetch modules');
            console.error('Error fetching modules:', error);
        }
    };

    const fetchFilesForModule = async (moduleId) => {
        try {
            const data = await getFilesByModule(moduleId);
            setModuleFiles(prev => ({
                ...prev,
                [moduleId]: data.files || []
            }));
        } catch (error) {
            console.error('Error fetching files for module:', error);
        }
    };

    const toggleModule = (moduleId) => {
        setExpandedModules(prev => ({
            ...prev,
            [moduleId]: !prev[moduleId]
        }));
    };

    // Module CRUD operations
    const handleCreateModule = () => {
        setSelectedModule(null);
        setIsModuleModalOpen(true);
    };

    const handleEditModule = (module) => {
        setSelectedModule(module);
        setIsModuleModalOpen(true);
    };

    const handleDeleteModule = async (moduleId, moduleName) => {
        if (window.confirm(`Are you sure you want to delete "${moduleName}"? This will also delete all files in this module.`)) {
            try {
                await deleteModule(moduleId);
                toast.success('Module deleted successfully!');
                fetchModules();
            } catch (error) {
                toast.error(error.message || 'Failed to delete module');
                console.error('Error deleting module:', error);
            }
        }
    };

    const handleSubmitModule = async (formData) => {
        setIsModuleSubmitting(true);
        try {
            if (selectedModule) {
                await updateModule(selectedModule._id, formData);
                toast.success('Module updated successfully!');
            } else {
                await createModule(formData);
                toast.success('Module created successfully!');
            }
            setIsModuleModalOpen(false);
            fetchModules();
        } catch (error) {
            toast.error(error.message || 'Failed to save module');
            console.error('Error saving module:', error);
        } finally {
            setIsModuleSubmitting(false);
        }
    };

    const handleCloseModuleModal = () => {
        if (!isModuleSubmitting) {
            setIsModuleModalOpen(false);
            setSelectedModule(null);
        }
    };

    // File CRUD operations
    const handleCreateFile = (moduleId) => {
        setCurrentModuleId(moduleId);
        setSelectedFile(null);
        setIsFileModalOpen(true);
    };

    const handleEditFile = (file, moduleId) => {
        setCurrentModuleId(moduleId);
        setSelectedFile(file);
        setIsFileModalOpen(true);
    };

    const handleDeleteFile = async (fileId, fileName) => {
        if (window.confirm(`Are you sure you want to delete "${fileName}"?`)) {
            try {
                await deleteFile(fileId);
                toast.success('File deleted successfully!');
                // Refresh files for the module
                for (const module of modules) {
                    await fetchFilesForModule(module._id);
                }
            } catch (error) {
                toast.error(error.message || 'Failed to delete file');
                console.error('Error deleting file:', error);
            }
        }
    };

    const handleSubmitFile = async (formData) => {
        setIsFileSubmitting(true);
        try {
            if (selectedFile) {
                await updateFile(selectedFile._id, formData);
                toast.success('File updated successfully!');
            } else {
                await createFile(formData);
                toast.success('File added successfully!');
            }
            setIsFileModalOpen(false);
            await fetchFilesForModule(currentModuleId);
        } catch (error) {
            toast.error(error.message || 'Failed to save file');
            console.error('Error saving file:', error);
        } finally {
            setIsFileSubmitting(false);
        }
    };

    const handleCloseFileModal = () => {
        if (!isFileSubmitting) {
            setIsFileModalOpen(false);
            setSelectedFile(null);
            setCurrentModuleId(null);
        }
    };

    const getFileIcon = (fileType) => {
        switch (fileType) {
            case 'pdf':
            case 'document':
                return <FileText size={18} className="text-red-500" />;
            case 'video':
                return <Video size={18} className="text-purple-500" />;
            case 'image':
                return <Image size={18} className="text-blue-500" />;
            case 'link':
                return <LinkIcon size={18} className="text-green-500" />;
            default:
                return <FileIcon size={18} className="text-gray-500" />;
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-700 mb-4">Course not found</h2>
                    <button
                        onClick={() => navigate('/courses')}
                        className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
                    >
                        Back to Courses
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
            {/* Header */}
            <div className="max-w-6xl mx-auto mb-8">
                <button
                    onClick={() => navigate('/courses')}
                    className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 mb-4 font-semibold transition-colors"
                >
                    <ArrowLeft size={20} />
                    Back to Courses
                </button>

                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <h1 className="text-4xl font-bold text-gray-800 mb-3">{course.courseName}</h1>
                            <p className="text-gray-600 mb-4">{course.courseDescription}</p>
                            <div className="flex items-center gap-4">
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${course.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {course.status === 'active' ? 'Active' : 'Draft'}
                                </span>
                                <span className="text-sm text-gray-500">
                                    {modules.length} {modules.length === 1 ? 'Module' : 'Modules'}
                                </span>
                            </div>
                        </div>
                        <img
                            src={course.courseImage}
                            alt={course.courseName}
                            className="w-48 h-32 object-cover rounded-xl"
                            onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/400x300?text=Course';
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Modules Section */}
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Course Modules</h2>
                    <button
                        onClick={handleCreateModule}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                    >
                        <Plus size={20} />
                        Add Module
                    </button>
                </div>

                {modules.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                        <FileText size={64} className="mx-auto text-gray-400 mb-4" />
                        <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Modules Yet</h3>
                        <p className="text-gray-500 mb-6">Get started by adding your first module</p>
                        <button
                            onClick={handleCreateModule}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
                        >
                            <Plus size={20} />
                            Add Your First Module
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {modules.map((module) => (
                            <div key={module._id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                                {/* Module Header */}
                                <div className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4 flex-1">
                                            <button
                                                onClick={() => toggleModule(module._id)}
                                                className="p-2 hover:bg-white/50 rounded-lg transition-colors"
                                            >
                                                {expandedModules[module._id] ? (
                                                    <ChevronDown size={24} className="text-indigo-600" />
                                                ) : (
                                                    <ChevronRight size={24} className="text-indigo-600" />
                                                )}
                                            </button>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-gray-800">{module.moduleName}</h3>
                                                <p className="text-gray-600 text-sm mt-1">{module.moduleDescription}</p>
                                            </div>
                                            <span className="text-sm text-gray-500">
                                                {moduleFiles[module._id]?.length || 0} {moduleFiles[module._id]?.length === 1 ? 'file' : 'files'}
                                            </span>
                                        </div>
                                        <div className="flex gap-2 ml-4">
                                            <button
                                                onClick={() => handleEditModule(module)}
                                                className="p-2 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200 transition-colors"
                                                title="Edit Module"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteModule(module._id, module.moduleName)}
                                                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                                                title="Delete Module"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Module Files - Collapsible */}
                                {expandedModules[module._id] && (
                                    <div className="p-6 bg-white">
                                        <div className="flex items-center justify-between mb-4">
                                            <h4 className="font-semibold text-gray-700">Files</h4>
                                            <button
                                                onClick={() => handleCreateFile(module._id)}
                                                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-lg hover:from-green-700 hover:to-teal-700 transition-all text-sm"
                                            >
                                                <Plus size={16} />
                                                Add File
                                            </button>
                                        </div>

                                        {!moduleFiles[module._id] || moduleFiles[module._id].length === 0 ? (
                                            <div className="text-center py-8 text-gray-500">
                                                <FileIcon size={48} className="mx-auto mb-2 opacity-50" />
                                                <p>No files in this module yet</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-2">
                                                {moduleFiles[module._id].map((file) => (
                                                    <div
                                                        key={file._id}
                                                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                                                    >
                                                        <div className="flex items-center gap-3 flex-1">
                                                            {getFileIcon(file.fileType)}
                                                            <div className="flex-1">
                                                                <h5 className="font-medium text-gray-800">{file.fileName}</h5>
                                                                <a
                                                                    href={file.fileUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-sm text-indigo-600 hover:underline"
                                                                >
                                                                    {file.fileUrl}
                                                                </a>
                                                            </div>
                                                            <span className="text-xs text-gray-500 px-2 py-1 bg-white rounded">
                                                                {file.fileType}
                                                            </span>
                                                        </div>
                                                        <div className="flex gap-2 ml-4">
                                                            <button
                                                                onClick={() => handleEditFile(file, module._id)}
                                                                className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                                                                title="Edit File"
                                                            >
                                                                <Edit2 size={16} />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteFile(file._id, file.fileName)}
                                                                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                                                                title="Delete File"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modals */}
            <ModuleModal
                isOpen={isModuleModalOpen}
                onClose={handleCloseModuleModal}
                onSubmit={handleSubmitModule}
                module={selectedModule}
                courseId={id}
                isLoading={isModuleSubmitting}
            />

            <FileModal
                isOpen={isFileModalOpen}
                onClose={handleCloseFileModal}
                onSubmit={handleSubmitFile}
                file={selectedFile}
                moduleId={currentModuleId}
                isLoading={isFileSubmitting}
            />
        </div>
    );
};

export default CourseDetail;
