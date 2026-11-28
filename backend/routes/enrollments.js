const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const Student = require('../models/Student');
const Course = require('../models/Course');

// POST enroll a student in a course
router.post('/', async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    if (!studentId || !courseId) {
      return res.status(400).json({ error: 'Both student and course are required.' });
    }

    const [studentExists, courseExists] = await Promise.all([
      Student.exists({ _id: studentId }),
      Course.exists({ _id: courseId })
    ]);
    if (!studentExists || !courseExists) {
      return res.status(404).json({ error: 'Selected student or course does not exist.' });
    }

    const enrollment = await Enrollment.create({ student: studentId, course: courseId });
    res.status(201).json(enrollment);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Student is already enrolled in this course.' });
    }
    res.status(400).json({ error: err.message });
  }
});

// GET all students enrolled in a specific course
router.get('/course/:courseId', async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ course: req.params.courseId })
      .populate('student');
    const students = enrollments.map(e => e.student).filter(Boolean);
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch course roster.' });
  }
});

module.exports = router;