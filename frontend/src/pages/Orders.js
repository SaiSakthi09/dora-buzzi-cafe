import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await API.get('/orders/my-orders');
      setOrders(data);
    } catch {
      setError('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (orderId, amount) => {
    try {
      await API.post('/payments', {
        order_id: orderId,
        amount: amount,
        payment_method: 'Credit Card'
      });
      // Update local state to show paid
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, payment_status: 'paid' } : order
      ));
      alert('Payment Successful!');
    } catch (error) {
      alert('Payment Failed: ' + (error.response?.data?.message || error.message));
    }
  };

  if (loading) return (
    <div className="orders-page container">
      <h1>My Orders</h1>
      {[...Array(3)].map((_, i) => (
        <div key={i} className="order-skeleton card">
          <div className="skeleton-line shimmer" style={{ width: '40%' }} />
          <div className="skeleton-line shimmer" style={{ width: '60%' }} />
          <div className="skeleton-line shimmer" style={{ width: '80%' }} />
        </div>
      ))}
    </div>
  );

  if (error) return (
    <div className="orders-page container">
      <h1>My Orders</h1>
      <div className="error-state card">
        <div className="error-state-icon">⚠️</div>
        <h3>Failed to Load Orders</h3>
        <p>{error}</p>
        <button className="btn-primary" onClick={fetchOrders}>Try Again</button>
      </div>
    </div>
  );

  return (
    <div className="orders-page container">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders-card card">
          <div className="empty-icon">🛒</div>
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders. Start ordering from our menu!</p>
          <Link to="/menu" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Browse Menu
          </Link>
        </div>
      ) : (
        orders.map(order => (
          <div key={order.id} className="order-card card">
            <div className="order-header">
              <div>
                <h3>Order #{String(order.id).padStart(6, '0')}</h3>
                <p className="order-date">Placed: {new Date(order.created_at).toLocaleString()}</p>
              </div>
              <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
            </div>

            <div className="order-meta">
              <span>💳 Payment: <strong style={{ color: order.payment_status === 'paid' ? 'green' : 'orange' }}>{order.payment_status?.toUpperCase() || 'PENDING'}</strong></span>
            </div>

            <div className="order-items">
              {order.items && order.items.map((item, idx) => (
                <div key={idx} className="order-item-row">
                  <span>{item.menuItem?.name || 'Item'}</span>
                  <span>x {item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <h4>Total: ₹{order.total_amount}</h4>
              {order.payment_status !== 'paid' && (
                <button className="btn-primary" onClick={() => handlePayment(order.id, order.total_amount)}>Pay Now</button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
