const express = require('express');
const router = express.Router();

const {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

// POST - Add student
router.post('/', addStudent);

// GET - View all students
router.get('/', getAllStudents);

// GET - View student by ID
router.get('/:id', getStudentById);

// PUT - Update student
router.put('/:id', updateStudent);

// DELETE - Delete student
router.delete('/:id', deleteStudent);

module.exports = router;
