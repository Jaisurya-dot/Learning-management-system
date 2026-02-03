import File from '../models/file.model.js';

// Get all files for a module
export const getFilesByModule = async (req, res) => {
    try {
        const { moduleId } = req.params;
        const files = await File.find({ moduleId }).sort({ order: 1 });
        res.status(200).json({
            success: true,
            files
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// Get single file by ID
export const getFileById = async (req, res) => {
    try {
        const { id } = req.params;
        const file = await File.findById(id);

        if (!file) {
            return res.status(404).json({
                success: false,
                message: 'File not found'
            });
        }

        res.status(200).json({
            success: true,
            file
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// Create new file
export const createFile = async (req, res) => {
    try {
        const { moduleId, fileName, fileUrl, fileType, order } = req.body;

        const newFile = new File({
            moduleId,
            fileName,
            fileUrl,
            fileType,
            order
        });

        await newFile.save();

        res.status(201).json({
            success: true,
            message: 'File created successfully',
            file: newFile
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create file',
            error: error.message
        });
    }
};

// Update file
export const updateFile = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const updatedFile = await File.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedFile) {
            return res.status(404).json({
                success: false,
                message: 'File not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'File updated successfully',
            file: updatedFile
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update file',
            error: error.message
        });
    }
};

// Delete file
export const deleteFile = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedFile = await File.findByIdAndDelete(id);

        if (!deletedFile) {
            return res.status(404).json({
                success: false,
                message: 'File not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'File deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete file',
            error: error.message
        });
    }
};
