import React, { useState, useEffect } from 'react';
import Toast from '../components/Toast';
import ConfirmModal from '../components/ConfirmModal';
import API from '../utils/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [orders, setOrders]       = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [tab, setTab]             = useState('orders');
  const [form, setForm]           = useState({ name: '', price: '', category: 'Snacks', description: '', image: '' });
  const [toast, setToast]         = useState(null);
  const [confirm, setConfirm]     = useState(null);
  const [loading, setLoading]     = useState(true);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [ordersRes, menuRes] = await Promise.all([API.get('/orders'), API.get('/menu')]);
      setOrders(ordersRes.data);
      setMenuItems(menuRes.data);
    } catch {
      setToast({ message: 'Failed to load data', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}`, { status });
      setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
      setToast({ message: `Order status updated to ${status}`, type: 'success' });
    } catch {
      setToast({ message: 'Failed to update status', type: 'error' });
    }
  };

  const addMenuItem = async (e) => {
    e.preventDefault();
    try {
      await API.post('/menu', form);
      setForm({ name: '', price: '', category: 'Snacks', description: '', image: '' });
      setToast({ message: 'Menu item added successfully!', type: 'success' });
      const { data } = await API.get('/menu');
      setMenuItems(data);
    } catch {
      setToast({ message: 'Failed to add menu item', type: 'error' });
    }
  };

  const confirmDelete = (id, name) => {
    setConfirm({ id, message: `Delete "${name}" from the menu?` });
  };

  const handleDelete = async () => {
    try {
      await API.delete(`/menu/${confirm.id}`);
      setMenuItems(menuItems.filter(i => i.id !== confirm.id));
      setToast({ message: 'Menu item deleted', type: 'success' });
    } catch {
      setToast({ message: 'Failed to delete item', type: 'error' });
    } finally {
      setConfirm(null);
    }
  };

  // Stats
  const totalRevenue  = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;
  const readyOrders   = orders.filter(o => o.status === 'Ready').length;

  return (
    <div className="admin-page container">
      {toast   && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {confirm && <ConfirmModal message={confirm.message} onConfirm={handleDelete} onCancel={() => setConfirm(null)} />}

      <h1>Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>{orders.length}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>₹{totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{pendingOrders}</h3>
            <p>Pending Orders</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{readyOrders}</h3>
            <p>Ready for Pickup</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🍽️</div>
          <div className="stat-info">
            <h3>{menuItems.length}</h3>
            <p>Menu Items</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>
          📋 Orders {pendingOrders > 0 && <span className="badge">{pendingOrders}</span>}
        </button>
        <button className={tab === 'menu' ? 'active' : ''} onClick={() => setTab('menu')}>
          🍽️ Menu
        </button>
      </div>

      {loading && <div className="admin-loading">Loading...</div>}

      {/* Orders Tab */}
      {!loading && tab === 'orders' && (
        <div>
          {orders.length === 0 ? (
            <div className="empty-state card">
              <div className="empty-icon">📋</div>
              <h3>No Orders Yet</h3>
              <p>Orders will appear here once customers start ordering</p>
            </div>
          ) : (
            orders.map(order => (
              <div key={order.id} className="admin-order-card card">
                <div className="order-header">
                  <div>
                    <h3>Order #{String(order.id).padStart(6, '0')}</h3>
                    <p className="order-date">Placed: {new Date(order.created_at).toLocaleString()}</p>
                    <p className="order-payment">Payment: <strong style={{ color: order.payment_status === 'paid' ? 'green' : 'orange' }}>{order.payment_status?.toUpperCase() || 'PENDING'}</strong></p>
                  </div>
                  <p className="order-time">📅 Pickup: {new Date(order.pickupTime).toLocaleString()}</p>
                </div>
                <div className="admin-order-right">
                    <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                    <h4>₹{order.totalAmount}</h4>
                </div>
                <div className="order-items-list">
                  {order.items?.map((item, idx) => (
                    <span key={idx} className="order-item-tag">
                      {item.menuItem?.name} x{item.quantity}
                    </span>
                  ))}
                </div>
                <div className="status-update">
                  <label>Update Status:</label>
                  <select value={order.status} onChange={(e) => updateStatus(order.id, e.target.value)}>
                    <option>Pending</option>
                    <option>Preparing</option>
                    <option>Ready</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Menu Tab */}
      {!loading && tab === 'menu' && (
        <div>
          <form onSubmit={addMenuItem} className="add-menu-form card">
            <h3>➕ Add Menu Item</h3>
            <div className="form-row">
              <input placeholder="Item Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
              <input type="number" placeholder="Price (₹)" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required />
            </div>
            <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})}>
              <option>Snacks</option>
              <option>Meals</option>
              <option>Beverages</option>
            </select>
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3} />
            <input placeholder="Image URL (optional)" value={form.image} onChange={(e) => setForm({...form, image: e.target.value})} />
            <button type="submit" className="btn-primary">Add Item</button>
          </form>

          <div className="menu-list">
            {menuItems.length === 0 ? (
              <div className="empty-state card">
                <div className="empty-icon">🍽️</div>
                <h3>No Menu Items</h3>
                <p>Add your first menu item using the form above</p>
              </div>
            ) : (
              menuItems.map(item => (
                <div key={item.id} className="menu-admin-card card">
                  <div className="menu-admin-info">
                    <h4>{item.name}</h4>
                    <span className="category-badge">{item.category}</span>
                    <p className="price">₹{item.price}</p>
                    <span className={`availability ${item.available ? 'in-stock' : 'out-of-stock'}`}>
                      {item.available ? 'Available' : 'Out of Stock'}
                    </span>
                  </div>
                  <div className="menu-admin-actions">
                    <button className="btn-secondary" onClick={() => {
                      // Note: setEditingItem and setFormData require corresponding state declarations not in original snippet
                    }}>✏️ Edit</button>
                    <button className="btn-remove" onClick={() => confirmDelete(item.id, item.name)}>🗑 Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
