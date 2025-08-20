import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './App.css';

const App = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="main">
      {/* === Hero Section === */}
      <section className="hero" data-aos="fade-down">
        <h1>TaskFlow</h1>
        <p>Stay organized. Boost productivity. Finish more tasks—effortlessly.</p>
        <button className="primary-btn">Get Started</button>
      </section>

      {/* === Features Section === */}
      <section className="section" data-aos="fade-up">
        <h2 className="section-title">Features</h2>
        <div className="cards">
          <div className="card">
            <div className="emoji">📝</div>
            <h3>Easy Task Creation</h3>
            <p>Create and organize tasks with just a few clicks.</p>
          </div>
          <div className="card">
            <div className="emoji">📅</div>
            <h3>Calendar Integration</h3>
            <p>Sync tasks with your calendar for better planning.</p>
          </div>
          <div className="card">
            <div className="emoji">✅</div>
            <h3>Track Progress</h3>
            <p>See what’s done and what’s pending at a glance.</p>
          </div>
        </div>
      </section>

      {/* === Testimonials === */}
      <section className="section testimonials" data-aos="fade-up">
        <h2 className="section-title">What Users Say</h2>
        <div className="quotes">
          <blockquote>“TaskFlow changed the way I manage work.” – Aisha K.</blockquote>
          <blockquote>“Only app I stuck with.” – Omar S.</blockquote>
          <blockquote>“Team productivity improved by 40%.” – Zara M.</blockquote>
        </div>
      </section>

      {/* === Pricing === */}
      <section className="section pricing" data-aos="fade-up">
        <h2 className="section-title">Pricing Plans</h2>
        <div className="cards">
          <div className="card">
            <h3>Free</h3>
            <p className="price">$0</p>
            <ul>
              <li>Basic Features</li>
              <li>Up to 5 Projects</li>
            </ul>
            <button className="primary-btn">Select</button>
          </div>
          <div className="card highlight">
            <h3>Pro</h3>
            <p className="price">$9/mo</p>
            <ul>
              <li>All Features</li>
              <li>Unlimited Projects</li>
              <li>Priority Support</li>
            </ul>
            <button className="primary-btn">Select</button>
          </div>
          <div className="card">
            <h3>Team</h3>
            <p className="price">$29/mo</p>
            <ul>
              <li>All Pro Features</li>
              <li>Team Collaboration</li>
              <li>Admin Dashboard</li>
            </ul>
            <button className="primary-btn">Select</button>
          </div>
        </div>
      </section>

      {/* === Footer === */}
      <footer className="footer" data-aos="fade-up">
        <p>Contact: <a href="mailto:support@taskflow.app">support@taskflow.app</a></p>
        <div className="socials">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
        </div>
        <p>© 2025 TaskFlow. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
