const express = require('express');
const { getCourses, enrollCourse, getMyCourses, markCourseComplete } = require('../controllers/courseController');
const router = express.Router();

router.get('/', getCourses);
router.post('/enroll', enrollCourse);
router.get('/mycourses/:userId', getMyCourses);
router.post('/complete', markCourseComplete);

module.exports = router;
