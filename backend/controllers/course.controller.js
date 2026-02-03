import Course from "../models/course.model.js";

// Create a new course
export const createCourse = async (req, res) => {
    try {
        const { courseName, courseDescription, courseImage } = req.body;

        // Validation
        if (!courseName || !courseDescription || !courseImage) {
            return res.status(400).json({
                message: "All fields are required (courseName, courseDescription, courseImage)"
            });
        }

        const course = await Course.create(req.body);
        res.status(201).json({
            course,
            message: "Course created successfully"
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Course creation failed"
        });
    }
};

// Get all courses
export const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        res.status(200).json({
            courses,
            message: "Courses fetched successfully"
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Courses fetching failed"
        });
    }
};

// Get a single course by ID
export const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            course,
            message: "Course fetched successfully"
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Course fetching failed"
        });
    }
};

// Update a course
export const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            course,
            message: "Course updated successfully"
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Course updating failed"
        });
    }
};

// Delete a course
export const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            course,
            message: "Course deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Course deleting failed"
        });
    }
};
