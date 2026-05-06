import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page container">
      <h1>Contact Us</h1>
      <div className="contact-content">
        <div className="card">
          <h3>📍 Location</h3>
          <p>Chennai-Bangalore Highway</p>
          <p>Near Vellore, Tamil Nadu</p>
        </div>
        <div className="card">
          <h3>📞 Phone</h3>
          <p><a href="tel:+919876543210">+91 98765 43210</a></p>
        </div>
        <div className="card">
          <h3>📧 Email</h3>
          <p><a href="mailto:info@dorabuzzi.com">info@dorabuzzi.com</a></p>
        </div>
        <div className="card">
          <h3>🕒 Working Hours</h3>
          <p>Monday - Sunday</p>
          <p>6:00 AM - 10:00 PM</p>
        </div>
      </div>
      <div className="map-container">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8534!2d79.1325!3d12.9165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzU5LjQiTiA3OcKwMDcnNTcuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%" 
          height="400" 
          style={{border:0}} 
          allowFullScreen="" 
          loading="lazy"
          title="Cafe Location"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
