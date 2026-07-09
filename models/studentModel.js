const db = require('../config/db');

const Student = {
  // Notun student create kora
  create: (data, callback) => {
    const sql = 'INSERT INTO students (name, roll, department, year, semester, address) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [data.name, data.roll, data.department, data.year, data.semester, data.address], callback);
  },

  // Shob student dekhano (pagination + search shoho)
  getAll: (search, limit, offset, callback) => {
    let sql = 'SELECT * FROM students';
    let params = [];

    if (search) {
      sql += ' WHERE name LIKE ? OR department LIKE ?';
      params.push(`%${search}%`, `%${search}%`);
    }

    sql += ' LIMIT ? OFFSET ?';
    params.push(limit, offset);

    db.query(sql, params, callback);
  },

  // Total koyta student ache (pagination er jonno)
  count: (search, callback) => {
    let sql = 'SELECT COUNT(*) AS total FROM students';
    let params = [];
    if (search) {
      sql += ' WHERE name LIKE ? OR department LIKE ?';
      params.push(`%${search}%`, `%${search}%`);
    }
    db.query(sql, params, callback);
  },

  // Ekjon student ID diye khoja
  getById: (id, callback) => {
    db.query('SELECT * FROM students WHERE id = ?', [id], callback);
  },

  // Student update kora
  update: (id, data, callback) => {
    const sql = 'UPDATE students SET name=?, roll=?, department=?, year=?, semester=?, address=? WHERE id=?';
    db.query(sql, [data.name, data.roll, data.department, data.year, data.semester, data.address, id], callback);
  },

  // Student delete kora
  delete: (id, callback) => {
    db.query('DELETE FROM students WHERE id = ?', [id], callback);
  }
};

module.exports = Student;