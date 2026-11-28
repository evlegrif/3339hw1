const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Enrollment = require('../models/Enrollment');

// GET all students or search by name/studentId
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { studentId: { $regex: search, $options: 'i' } }
          ]
        }
      : {};
    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch students.' });
  }
});

// POST new student
router.post('/', async (req, res) => {
  try {
    const { name, studentId, phone, zip } = req.body;
    if (!name || !studentId || !phone || !zip) {
      return res.status(400).json({ error: 'All student fields are required.' });
    }
    const student = await Student.create({ name, studentId, phone, zip });
    res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'A student with this Student ID already exists.' });
    }
    res.status(400).json({ error: err.message });
  }
});

// DELETE student + cascade delete enrollments
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found.' });
    await Enrollment.deleteMany({ student: req.params.id });
    res.json({ message: 'Student and associated enrollments deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete student.' });
  }
});

module.exports = router;