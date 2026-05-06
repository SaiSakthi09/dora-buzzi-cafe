const pool = require('../config/db');

exports.getMenu = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM menu_items WHERE available = true');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const { name, price, category, available } = req.body;
    const result = await pool.query(
      'INSERT INTO menu_items (name, price, category, available) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, price, category, available !== undefined ? available : true]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const { name, price, category, available } = req.body;
    const result = await pool.query(
      'UPDATE menu_items SET name = COALESCE($1, name), price = COALESCE($2, price), category = COALESCE($3, category), available = COALESCE($4, available) WHERE id = $5 RETURNING *',
      [name, price, category, available, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Item not found' });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    await pool.query('DELETE FROM menu_items WHERE id = $1', [req.params.id]);
    res.json({ message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
