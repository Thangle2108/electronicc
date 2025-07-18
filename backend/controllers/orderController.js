const db = require('../db');

exports.create = async (req, res) => {
  const { info, items, total } = req.body;
  const user_id = req.user.id;
  await db.query(
    'INSERT INTO orders (user_id, info, items, total, date) VALUES (?,?,?,?,NOW())',
    [user_id, JSON.stringify(info), JSON.stringify(items), total]
  );
  res.json({ success: true });
};

exports.getMyOrders = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM orders WHERE user_id=? ORDER BY id DESC', [req.user.id]);
  res.json(rows);
};

exports.getAll = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM orders ORDER BY id DESC');
  res.json(rows);
};
