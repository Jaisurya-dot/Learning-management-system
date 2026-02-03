import express from 'express';
import {
    getModulesByCourse,
    getModuleById,
    createModule,
    updateModule,
    deleteModule
} from '../controllers/module.controller.js';

const router = express.Router();

// Get all modules for a course
router.get('/course/:courseId', getModulesByCourse);

// Get module by ID
router.get('/:id', getModuleById);

// Create new module
router.post('/', createModule);

// Update module
router.put('/:id', updateModule);

// Delete module
router.delete('/:id', deleteModule);

export default router;
