const db = require('../db');
const jwt = require('jsonwebtoken');
const { SECRET } = require('../middleware/auth');

// Đăng ký KHÔNG mã hóa password
exports.register = async (req, res) => {
  const { username, password } = req.body;
  try {
    await db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, password]);
    res.json({ success: true });
  } catch (e) {
    res.status(400).json({ error: 'Tài khoản đã tồn tại!' });
  }
};

// Đăng nhập kiểm tra password thẳng
exports.login = async (req, res) => {
  const { username, password } = req.body;
  const [users] = await db.query('SELECT * FROM users WHERE username=?', [username]);
  if (!users.length) return res.status(401).json({ error: 'Sai tài khoản!' });
  const user = users[0];
  // So sánh password gốc
  if (user.password !== password) return res.status(401).json({ error: 'Sai mật khẩu!' });

  
  res.json({ success: true, username: user.username, role: user.role });
};
