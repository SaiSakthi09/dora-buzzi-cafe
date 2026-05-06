import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Toast from '../components/Toast';
import API from '../utils/api';
import './Menu.css';

const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="skeleton-img shimmer" />
    <div className="skeleton-line shimmer" style={{ width: '70%' }} />
    <div className="skeleton-line shimmer" style={{ width: '90%' }} />
    <div className="skeleton-footer">
      <div className="skeleton-line shimmer" style={{ width: '30%' }} />
      <div className="skeleton-btn shimmer" />
    </div>
  </div>
);

const Menu = () => {
  const [items, setItems]       = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [toast, setToast]       = useState(null);
  const { addToCart }           = useContext(CartContext);

  useEffect(() => { fetchMenu(); }, []);

  const fetchMenu = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await API.get('/menu');
      setItems(data);
    } catch {
      setError('Failed to load menu. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    setToast({ message: `${item.name} added to cart!`, type: 'success' });
  };

  const filtered = category === 'All' ? items : items.filter(i => i.category === category);

  return (
    <div className="menu-page container">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <h1>Our Menu</h1>

      <div className="category-filter">
        {['All', 'Snacks', 'Meals', 'Beverages'].map(cat => (
          <button
            key={cat}
            className={category === cat ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && (
        <div className="menu-grid">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {error && !loading && (
        <div className="error-state">
          <div className="error-state-icon">⚠️</div>
          <h3>Failed to Load Menu</h3>
          <p>{error}</p>
          <button className="btn-primary" onClick={fetchMenu}>Try Again</button>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">🍽️</div>
          <h3>No Items Found</h3>
          <p>No items available in this category</p>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="menu-grid">
          {filtered.map(item => (
            <div key={item.id} className="menu-item card">
              <img
                src={item.image || `https://placehold.co/300x200/d4a574/white?text=${encodeURIComponent(item.name)}`}
                alt={item.name}
                onError={(e) => { e.target.src = `https://placehold.co/300x200/d4a574/white?text=${encodeURIComponent(item.name)}`; }}
              />
              <div className="menu-item-body">
                <span className="item-category-badge">{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="item-footer">
                  <span className="price">₹{item.price}</span>
                  <button className="btn-primary" onClick={() => handleAddToCart(item)}>Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;
