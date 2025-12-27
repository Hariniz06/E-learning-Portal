const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
const getCourses = async (req, res) => {
    try {
        const courses = await Course.find({});
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Enroll in a course
// @route   POST /api/courses/enroll
// @access  Private
const enrollCourse = async (req, res) => {
    const { courseId, userId } = req.body;

    try {
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (!user.enrolledCourses) {
            user.enrolledCourses = [];
        }

        if (user.enrolledCourses.includes(courseId)) {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }

        user.enrolledCourses.push(courseId);
        await user.save();

        res.status(200).json({ message: 'Enrolled successfully' });
    } catch (error) {
        console.error('Enrollment Error:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get User Enrolled Courses
// @route   GET /api/courses/mycourses/:userId
// @access  Private
const getMyCourses = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).populate('enrolledCourses').populate('completedCourses');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Ensure arrays exist
        if (!user.enrolledCourses) user.enrolledCourses = [];
        if (!user.completedCourses) user.completedCourses = [];

        // Filter out completed courses from enrolled list to show only "In Progress"
        const completedIds = user.completedCourses.map(c => c._id.toString());
        const inProgressCourses = user.enrolledCourses.filter(c => !completedIds.includes(c._id.toString()));

        res.json({
            enrolled: inProgressCourses,
            completed: user.completedCourses
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Mark course as complete
// @route   POST /api/courses/complete
// @access  Private
const markCourseComplete = async (req, res) => {
    const { courseId, userId } = req.body;

    try {
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (!user.completedCourses) {
            user.completedCourses = [];
        }

        if (user.completedCourses.includes(courseId)) {
            return res.status(400).json({ message: 'Course already completed' });
        }

        user.completedCourses.push(courseId);

        // Optional: Remove from enrolled if you want it only in completed, 
        // but usually users want to see it in both or just marked as done.
        // For now, let's keep it in enrolled but add to completed for tracking.

        await user.save();

        res.status(200).json({ message: 'Course marked as complete' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getCourses, enrollCourse, getMyCourses, markCourseComplete };
