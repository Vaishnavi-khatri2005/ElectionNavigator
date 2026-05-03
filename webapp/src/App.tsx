import React from 'react';
import Hero from './components/Hero';
import TimelineSection from './components/TimelineSection';
import StepsSection from './components/StepsSection';
import ScenariosSection from './components/ScenariosSection';
import ChatAssistant from './components/ChatAssistant';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-logo">Election Navigator</div>
          <div className="nav-links">
            <a href="#timeline">Timeline</a>
            <a href="#steps">Steps</a>
            <a href="#scenarios">Scenarios</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <TimelineSection />
        <StepsSection />
        <ScenariosSection />
      </main>

      <footer className="footer">
        <p>Interactive Election Assistant &copy; 2026. Empowering voters with accessible information.</p>
        <p className="footer-disclaimer">Not affiliated with the Election Commission of India. For official information, visit <a href="https://eci.gov.in/" target="_blank" rel="noreferrer">eci.gov.in</a>.</p>
      </footer>
      <ChatAssistant />
    </div>
  );
};

export default App;
