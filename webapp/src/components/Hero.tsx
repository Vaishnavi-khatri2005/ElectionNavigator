import React from 'react';
import { Vote, ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  const scrollToNext = () => {
    const nextSection = document.getElementById('timeline');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="icon-wrapper">
          <Vote size={64} className="hero-icon" />
        </div>
        <h1 className="hero-title">
          Empowering Your <span className="highlight">Voice</span>
        </h1>
        <p className="hero-subtitle">
          Your interactive guide to understanding the election process, tracking timelines, and casting your vote with confidence.
        </p>
        <button className="primary-button" onClick={scrollToNext}>
          Start Navigating
        </button>
      </div>
      <div className="scroll-indicator" onClick={scrollToNext}>
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;
