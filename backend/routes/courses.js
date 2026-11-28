const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().sort({ courseId: 1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch courses.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { courseId, courseName } = req.body;
    if (!courseId || !courseName) {
      return res.status(400).json({ error: 'Course ID and Course Name are required.' });
    }
    const course = await Course.create({ courseId, courseName });
    res.status(201).json(course);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'A course with this Course ID already exists.' });
    }
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found.' });
    await Enrollment.deleteMany({ course: req.params.id });
    res.json({ message: 'Course and associated enrollments deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete course.' });
  }
});

module.exports = router;