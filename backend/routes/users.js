const express = require('express');
const router = express.Router();
const db = require('../db');

// Lấy danh sách users
router.get('/', async (req, res) => {
  const [users] = await db.query('SELECT * FROM users');
  res.json(users);
});

// Thêm user (chỉ để demo)
router.post('/register', async (req, res) => {
  const { username, password, role } = req.body;
  try {
    await db.query('INSERT INTO users (username, password, role) VALUES (?,?,?)', [username, password, role || 'user']);
    res.json({ success: true });
  } catch (e) {
    res.status(400).json({ error: 'Tài khoản đã tồn tại!' });
  }
});

// Xoá user
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM users WHERE id=?', [id]);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: 'Xoá user thất bại!' });
  }
});

module.exports = router;
