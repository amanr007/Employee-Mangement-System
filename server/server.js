// server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const employeeRoutes = require('./routes/employee');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Environment variables load karein
dotenv.config();

// Database se connect karein
connectDB();

const app = express();

// Middleware
app.use(express.json()); // Body-parser replace karta hai
app.use(cors()); // Front-end se requests accept karne ke liye

// Routes
app.use('/api/employees', employeeRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});