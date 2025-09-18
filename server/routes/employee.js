// routes/employee.js

const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee'); // Make sure '../models/Employee' points to the correct Mongoose model

// @desc    Get all employees with search and pagination
// @route   GET /api/employees
router.get('/', async (req, res) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.page) || 1;
    const keyword = req.query.search
      ? {
          $or: [
            { firstName: { $regex: req.query.search, $options: 'i' } },
            { lastName: { $regex: req.query.search, $options: 'i' } },
            { email: { $regex: req.query.search, $options: 'i' } },
            { position: { $regex: req.query.search, $options: 'i' } },
          ],
        }
      : {};

    const departmentFilter = req.query.department ? { department: req.query.department } : {};
    const statusFilter = req.query.status ? { status: req.query.status } : {};

    const count = await Employee.countDocuments({ ...keyword, ...departmentFilter, ...statusFilter });
    const employees = await Employee.find({ ...keyword, ...departmentFilter, ...statusFilter })
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({ employees, page, pages: Math.ceil(count / pageSize), total: count });
  } catch (error) {
    console.error("GET /api/employees Error:", error);
    res.status(500).json({ message: 'Server Error', details: error.message });
  }
});

// @desc    Get dashboard stats
// @route   GET /api/employees/stats
router.get('/stats', async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments({});
    const activeEmployees = await Employee.countDocuments({ status: 'Active' });

    const departmentStats = await Employee.aggregate([
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 },
          avgSalary: { $avg: '$salary' },
        },
      },
    ]);

    res.json({ totalEmployees, activeEmployees, departmentStats });
  } catch (error) {
    console.error("GET /api/employees/stats Error:", error);
    res.status(500).json({ message: 'Server Error', details: error.message });
  }
});

// @desc    Get single employee by ID
// @route   GET /api/employees/:id
router.get('/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (employee) {
      res.json(employee);
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    console.error("GET /api/employees/:id Error:", error);
    res.status(500).json({ message: 'Server Error', details: error.message });
  }
});

// @desc    Add a new employee
// @route   POST /api/employees
router.post('/', async (req, res) => {
  try {
    // 1. Data Destructuring
    const { firstName, lastName, email, phoneNumber, department, position, salary, hireDate, status } = req.body;

    // 2. Data Type Conversion (Crucial Fix for 500 error)
    const numericSalary = Number(salary); 

    // Assuming hireDate is coming in 'DD-MM-YYYY' from the form
    const dateParts = hireDate.split('-');
    // Date object creation: new Date(YYYY, MM (0-indexed), DD)
    const ISODate = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]); 

    // 3. Employee object creation
    const newEmployee = new Employee({ 
        firstName, 
        lastName, 
        email, 
        phoneNumber, 
        department, 
        position, 
        salary: numericSalary, // <-- Using converted number
        hireDate: ISODate,      // <-- Using converted Date object
        status 
    });

    // 4. Database mein save karna
    const createdEmployee = await newEmployee.save();
    res.status(201).json(createdEmployee);
  } catch (error) {
    // 🛑 Advanced Error Handling (For clearer client response and server logging)
    console.error("Employee Creation Error:", error); 
    
    if (error.code === 11000) {
      // Duplicate Key Error
      res.status(400).json({ message: 'Error: Email already exists.' });
    } else if (error.name === 'ValidationError') {
        // Mongoose Validation Error
        const messages = Object.values(error.errors).map(val => val.message);
        res.status(400).json({ message: `Validation Failed: ${messages.join(', ')}` });
    } else {
      res.status(500).json({ message: 'Server Error', details: error.message });
    }
  }
});


// @desc    Update an employee
// @route   PUT /api/employees/:id
router.put('/:id', async (req, res) => {
  try {
    // Note: Yahaan bhi salary aur hireDate ko update se pehle convert karna padega, 
    // agar aap front-end se unhe update kar rahe hain.
    const { firstName, lastName, email, phoneNumber, department, position, salary, hireDate, status } = req.body;
    const employee = await Employee.findById(req.params.id);

    if (employee) {
      employee.firstName = firstName || employee.firstName;
      employee.lastName = lastName || employee.lastName;
      employee.email = email || employee.email;
      employee.phoneNumber = phoneNumber || employee.phoneNumber;
      employee.department = department || employee.department;
      employee.position = position || employee.position;
      employee.salary = Number(salary) || employee.salary; // 💡 Converted to Number for safety
      employee.hireDate = hireDate || employee.hireDate; // Date handling can be complex, assuming input is valid or handled on client side
      employee.status = status || employee.status;

      const updatedEmployee = await employee.save();
      res.json(updatedEmployee);
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    console.error("PUT /api/employees/:id Error:", error);
    if (error.code === 11000) {
      res.status(400).json({ message: 'Email already exists' });
    } else {
      res.status(500).json({ message: 'Server Error', details: error.message });
    }
  }
});

// @desc    Delete an employee
// @route   DELETE /api/employees/:id
router.delete('/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (employee) {
      await employee.deleteOne();
      res.json({ message: 'Employee removed' });
    } else {
      res.status(404).json({ message: 'Employee not found' });
    }
  } catch (error) {
    console.error("DELETE /api/employees/:id Error:", error);
    res.status(500).json({ message: 'Server Error', details: error.message });
  }
});

module.exports = router;