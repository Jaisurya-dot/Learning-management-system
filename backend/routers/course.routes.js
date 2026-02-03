import express from "express";
import {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
} from "../controllers/course.controller.js";

const router = express.Router();

// Create a new course
router.post("/", createCourse);

// Get all courses
router.get("/", getAllCourses);

// Get a single course by ID
router.get("/:id", getCourseById);

// Update a course
router.put("/:id", updateCourse);

// Delete a course
router.delete("/:id", deleteCourse);

export default router;
