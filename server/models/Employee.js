// models/Employee.js

const mongoose = require('mongoose');

// Employee ka structure define karein
const EmployeeSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'First name is required'],
    },
    lastName: {
        type: String,
        required: [true, 'Last name is required'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true, // Email duplicate nahi ho sakta
    },
    phoneNumber: {
        type: String,
        required: [true, 'Phone number is required'],
    },
    department: {
        type: String,
        required: [true, 'Department is required'],
    },
    position: {
        type: String,
        required: [true, 'Position is required'],
    },
    salary: {
        type: Number, // 🛑 Dhyan dein: Yeh Number type hona chahiye
        required: [true, 'Salary is required'],
    },
    hireDate: {
        type: Date, // 🛑 Dhyan dein: Yeh Date type hona chahiye
        required: [true, 'Hire date is required'],
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive'], // Status sirf 'Active' ya 'Inactive' ho sakta hai
        default: 'Active',
    }
}, {
    timestamps: true // Yeh 'createdAt' aur 'updatedAt' fields add karta hai
});

// Model banakar export karein
const Employee = mongoose.model('Employee', EmployeeSchema);

module.exports = Employee;