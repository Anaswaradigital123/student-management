// Load environment variables
require('dotenv').config();

const express = require('express');
const db = require('./db');
const studentRoutes = require('./routes/studentRoutes');
const errorHandler = require('./middleware/errorHandler');
const app = express();

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Student API Server is running');
});

// Test database connection
app.get('/test-db', async (req, res) => {
    try {
        const connection = await db.getConnection();
        connection.release();

        res.json({
            message: 'Database connected successfully'
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

// Student CRUD routes
app.use('/students', studentRoutes);
app.use(errorHandler);
// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
