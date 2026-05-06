import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import Toast from '../components/Toast';
import API from '../utils/api';
import './Cart.css';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, total } = useContext(CartContext);
  const { user }        = useContext(AuthContext);
  const [pickupTime, setPickupTime] = useState('');
  const [loading, setLoading]       = useState(false);
  const [toast, setToast]           = useState(null);
  const navigate = useNavigate();

  const handleOrder = async () => {
    if (!user) {
      setToast({ message: 'Please login to place order', type: 'warning' });
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    if (!pickupTime) {
      setToast({ message: 'Please select a pickup time', type: 'warning' });
      return;
    }

    setLoading(true);
    try {
      await API.post('/orders', {
        items: cart.map(i => ({ item_id: i.id, quantity: i.quantity })),
        pickupTime,
        total_amount: total
      });
      setToast({ message: 'Order placed successfully!', type: 'success' });
      clearCart();
      setTimeout(() => navigate('/orders'), 1500);
    } catch {
      setToast({ message: 'Failed to place order. Try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container">
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        <div className="empty-cart-card">
          <div className="empty-cart-icon">🛍️</div>
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added anything yet</p>
          <Link to="/menu" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <h1>Your Cart</h1>

      {cart.map(item => (
        <div key={item.id} className="cart-item card">
          <div className="cart-item-info">
            <h3>{item.name}</h3>
            <p className="cart-item-price">₹{item.price} each</p>
          </div>
          <div className="cart-item-controls">
            <div className="quantity-controls">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <span className="cart-item-subtotal">₹{item.price * item.quantity}</span>
            <button className="btn-remove" onClick={() => removeFromCart(item.id)}>🗑 Remove</button>
          </div>
        </div>
      ))}

      <div className="cart-summary card">
        <div className="cart-total-row">
          <span>Total Amount</span>
          <h2>₹{total}</h2>
        </div>
        <div className="pickup-section">
          <label>📅 Select Pickup Time</label>
          <input
            type="datetime-local"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
            min={new Date().toISOString().slice(0, 16)}
          />
        </div>
        <button className="btn-primary place-order-btn" onClick={handleOrder} disabled={loading}>
          {loading ? 'Placing Order...' : '🛒 Place Order'}
        </button>
      </div>
    </div>
  );
};

export default Cart;
