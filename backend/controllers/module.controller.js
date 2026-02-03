import Module from '../models/module.model.js';

// Get all modules for a course
export const getModulesByCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const modules = await Module.find({ courseId }).sort({ order: 1 });
        res.status(200).json({
            success: true,
            modules
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// Get single module by ID
export const getModuleById = async (req, res) => {
    try {
        const { id } = req.params;
        const module = await Module.findById(id);

        if (!module) {
            return res.status(404).json({
                success: false,
                message: 'Module not found'
            });
        }

        res.status(200).json({
            success: true,
            module
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// Create new module
export const createModule = async (req, res) => {
    try {
        const { courseId, moduleName, moduleDescription, order } = req.body;

        const newModule = new Module({
            courseId,
            moduleName,
            moduleDescription,
            order
        });

        await newModule.save();

        res.status(201).json({
            success: true,
            message: 'Module created successfully',
            module: newModule
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create module',
            error: error.message
        });
    }
};

// Update module
export const updateModule = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const updatedModule = await Module.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedModule) {
            return res.status(404).json({
                success: false,
                message: 'Module not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Module updated successfully',
            module: updatedModule
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update module',
            error: error.message
        });
    }
};

// Delete module
export const deleteModule = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedModule = await Module.findByIdAndDelete(id);

        if (!deletedModule) {
            return res.status(404).json({
                success: false,
                message: 'Module not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Module deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete module',
            error: error.message
        });
    }
};
