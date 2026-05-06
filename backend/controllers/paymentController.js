const pool = require('../config/db');

exports.createPayment = async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { order_id, amount, payment_method } = req.body;

    // Insert into Payments
    const paymentResult = await client.query(
      'INSERT INTO payments (order_id, amount, payment_method, payment_status) VALUES ($1, $2, $3, $4) RETURNING *',
      [order_id, amount, payment_method || 'Credit Card', 'completed']
    );

    // Update Order payment_status
    await client.query(
      'UPDATE orders SET payment_status = $1 WHERE id = $2',
      ['paid', order_id]
    );

    await client.query('COMMIT');
    res.status(201).json({ message: 'Payment successful', payment: paymentResult.rows[0] });
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ message: error.message });
  } finally {
    client.release();
  }
};
