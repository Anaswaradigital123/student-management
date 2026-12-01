
const db = require('../db');

// POST - Add a new student
const addStudent = async (req, res, next) => {
    try {
        let { name, email, age } = req.body;

        // Validate name
        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'Name is required'
            });
        }

        // Validate email
        if (typeof email !== 'string') {
            return res.status(400).json({
                message: 'Valid email is required'
            });
        }

        email = email.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            return res.status(400).json({
                message: 'Valid email is required'
            });
        }

        // Validate age
        if (!Number.isInteger(age) || age <= 0) {
            return res.status(400).json({
                message: 'Age must be a positive integer'
            });
        }

        const [result] = await db.execute(
            'INSERT INTO students (name, email, age) VALUES (?, ?, ?)',
            [name.trim(), email, age]
        );

        res.status(201).json({
            message: 'Student added successfully',
            studentId: result.insertId
        });

    } catch (error) {
        next(error);
    }
};


// GET - View all students
const getAllStudents = async (req, res, next) => {
    try {
        const [students] = await db.execute(
            'SELECT * FROM students'
        );

        res.json(students);

    } catch (error) {
        next(error);
    }
};


// GET - View one student
const getStudentById = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const [students] = await db.execute(
            'SELECT * FROM students WHERE id = ?',
            [id]
        );

        if (students.length === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json(students[0]);

    } catch (error) {
        next(error);
    }
};


// PUT - Update student
const updateStudent = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const { name, email, age } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'Name is required'
            });
        }

        if (typeof email !== 'string') {
            return res.status(400).json({
                message: 'Valid email is required'
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            return res.status(400).json({
                message: 'Valid email is required'
            });
        }

        if (!Number.isInteger(age) || age <= 0) {
            return res.status(400).json({
                message: 'Age must be a positive integer'
            });
        }

        const [result] = await db.execute(
            'UPDATE students SET name = ?, email = ?, age = ? WHERE id = ?',
            [name.trim(), email.trim(), age, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student updated successfully'
        });

    } catch (error) {
        next(error);
    }
};


// DELETE - Delete student
const deleteStudent = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const [result] = await db.execute(
            'DELETE FROM students WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};


// Export all controller functions
module.exports = {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};
