import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Dora Buzzi Café</h1>
          <p>Pre-order your favorite food on Chennai-Bangalore Highway</p>
          <Link to="/menu" className="btn-primary">View Menu</Link>
        </div>
      </section>
      
      <section className="about container">
        <h2>About Us</h2>
        <p>Located on the Chennai-Bangalore Highway, Dora Buzzi Café offers delicious food for travelers. Pre-order your meal and pick it up without waiting!</p>
      </section>

      <section className="features container">
        <div className="feature-card">
          <h3>🍽️ Fresh Food</h3>
          <p>Quality ingredients, freshly prepared</p>
        </div>
        <div className="feature-card">
          <h3>⚡ Quick Pickup</h3>
          <p>Pre-order and skip the wait</p>
        </div>
        <div className="feature-card">
          <h3>📍 Highway Location</h3>
          <p>Convenient stop on your journey</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
