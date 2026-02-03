import express from 'express';
import {
    getFilesByModule,
    getFileById,
    createFile,
    updateFile,
    deleteFile
} from '../controllers/file.controller.js';

const router = express.Router();

// Get all files for a module
router.get('/module/:moduleId', getFilesByModule);

// Get file by ID
router.get('/:id', getFileById);

// Create new file
router.post('/', createFile);

// Update file
router.put('/:id', updateFile);

// Delete file
router.delete('/:id', deleteFile);

export default router;
