import React from 'react';

const Home = ({ onStart }) => {
  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      <div className="glass-card animate-fade-in" style={{ textAlign: 'center', maxWidth: '600px' }}>
        <h1 className="kbc-title">KBC QUIZ</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2.5rem' }}>
          Test your knowledge and win virtual glory! Are you ready to face the questions?
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={onStart}>
            Start Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
