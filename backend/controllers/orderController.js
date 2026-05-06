const pool = require('../config/db');

exports.createOrder = async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { items, total_amount } = req.body;
    
    // Insert into Orders
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total_amount) VALUES ($1, $2) RETURNING *',
      [req.user.id, total_amount]
    );
    const order = orderResult.rows[0];

    // Insert into Order_Items
    for (const item of items) {
      await client.query(
        'INSERT INTO order_items (order_id, item_id, quantity) VALUES ($1, $2, $3)',
        [order.id, item.menuItem || item.item_id, item.quantity]
      );
    }
    
    await client.query('COMMIT');
    res.status(201).json(order);
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ message: error.message });
  } finally {
    client.release();
  }
};

const getOrdersWithItems = async (ordersQuery, values = []) => {
  const result = await pool.query(ordersQuery, values);
  const orders = result.rows;
  
  if (orders.length === 0) return [];
  
  const orderIds = orders.map(o => o.id);
  const itemsResult = await pool.query(
    `SELECT oi.order_id, oi.quantity, m.id as "menuItem_id", m.name, m.price, m.category
     FROM order_items oi
     JOIN menu_items m ON oi.item_id = m.id
     WHERE oi.order_id = ANY($1)`,
    [orderIds]
  );
  
  const itemsByOrder = {};
  itemsResult.rows.forEach(row => {
    if (!itemsByOrder[row.order_id]) itemsByOrder[row.order_id] = [];
    itemsByOrder[row.order_id].push({
      menuItem: { id: row.menuItem_id, name: row.name, price: row.price, category: row.category },
      quantity: row.quantity
    });
  });

  return orders.map(order => ({
    ...order,
    items: itemsByOrder[order.id] || []
  }));
};

exports.getMyOrders = async (req, res) => {
  try {
    const ordersQuery = 'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC';
    const orders = await getOrdersWithItems(ordersQuery, [req.user.id]);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const ordersQuery = `
      SELECT o.*, u.name as customer_name, u.email as customer_email 
      FROM orders o 
      JOIN users u ON o.user_id = u.id 
      ORDER BY o.created_at DESC
    `;
    const orders = await getOrdersWithItems(ordersQuery);
    
    // Format to match old structure expecting customer object
    const formattedOrders = orders.map(order => ({
      ...order,
      customer: { name: order.customer_name, email: order.customer_email }
    }));
    
    res.json(formattedOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const result = await pool.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [req.body.status, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Order not found' });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
