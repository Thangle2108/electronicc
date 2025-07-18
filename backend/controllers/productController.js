const db = require('../db');

exports.getAll = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM products');
  res.json(rows);
};

exports.getOne = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM products WHERE id=?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Không tìm thấy!' });
  res.json(rows[0]);
};

exports.create = async (req, res) => {
  const { name, price, image, sale, description } = req.body;
  const [result] = await db.query(
    'INSERT INTO products (name, price, image, sale, description) VALUES (?, ?, ?, ?, ?)',
    [name, price, image, sale || 0, description]
  );
  res.json({ id: result.insertId });
};

exports.update = async (req, res) => {
  const { name, price, image, sale, description } = req.body;
  await db.query(
    'UPDATE products SET name=?, price=?, image=?, sale=?, description=? WHERE id=?',
    [name, price, image, sale || 0, description, req.params.id]
  );
  res.json({ success: true });
};

exports.remove = async (req, res) => {
  await db.query('DELETE FROM products WHERE id=?', [req.params.id]);
  res.json({ success: true });
};
