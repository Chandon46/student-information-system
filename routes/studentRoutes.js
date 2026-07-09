const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const studentController = require('../controllers/studentController');

// Validation rules
const validateStudent = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('roll').trim().notEmpty().withMessage('Class Roll is required')
    .isNumeric().withMessage('Class Roll must contain only numbers'),
  body('department').trim().notEmpty().withMessage('Department is required'),
  body('year').trim().notEmpty().withMessage('Year is required'),
  body('semester').trim().notEmpty().withMessage('Semester is required'),
  body('address').trim().notEmpty().withMessage('Address is required'),
];

router.get('/', studentController.showForm);                                  // Add form dekhano
router.post('/submit', validateStudent, studentController.submitForm);        // Form submit
router.get('/students', studentController.listStudents);                     // Shob dekhano
router.get('/students/edit/:id', studentController.editForm);                // Edit form
router.post('/students/update/:id', validateStudent, studentController.updateStudent); // Update
router.post('/students/delete/:id', studentController.deleteStudent);        // Delete

module.exports = router;