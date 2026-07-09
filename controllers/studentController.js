const Student = require('../models/studentModel');
const { validationResult } = require('express-validator');

// Add form dekhano
exports.showForm = (req, res) => {
  res.render('form', { errors: [], old: {} });
};

// Form submit + validation + save
exports.submitForm = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('form', { errors: errors.array(), old: req.body });
  }

  Student.create(req.body, (err) => {
    if (err) return res.status(500).send('Database error: ' + err.message);
    res.render('result', { student: req.body });
  });
};

// Shob student list dekhano (pagination + search shoho)
exports.listStudents = (req, res) => {
  const search = req.query.search || '';
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  Student.count(search, (err, countResult) => {
    if (err) return res.status(500).send('Database error: ' + err.message);
    const total = countResult[0].total;
    const totalPages = Math.ceil(total / limit);

    Student.getAll(search, limit, offset, (err, students) => {
      if (err) return res.status(500).send('Database error: ' + err.message);
      res.render('list', { students, search, page, totalPages });
    });
  });
};

// Edit form dekhano
exports.editForm = (req, res) => {
  Student.getById(req.params.id, (err, result) => {
    if (err) return res.status(500).send('Database error: ' + err.message);
    if (result.length === 0) return res.status(404).send('Student not found');
    res.render('edit', { student: result[0], errors: [] });
  });
};

// Update save kora
exports.updateStudent = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('edit', { student: { ...req.body, id: req.params.id }, errors: errors.array() });
  }

  Student.update(req.params.id, req.body, (err) => {
    if (err) return res.status(500).send('Database error: ' + err.message);
    res.redirect('/students');
  });
};

// Delete kora
exports.deleteStudent = (req, res) => {
  Student.delete(req.params.id, (err) => {
    if (err) return res.status(500).send('Database error: ' + err.message);
    res.redirect('/students');
  });
};