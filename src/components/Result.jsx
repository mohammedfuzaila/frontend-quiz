import React from 'react';

const Result = ({ score, total, onRestart }) => {
  const percentage = (score / total) * 100;
  let message = "Better luck next time!";
  if (percentage >= 80) message = "Brilliant! You're a genius!";
  else if (percentage >= 50) message = "Great job! Well played.";

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="glass-card animate-fade-in" style={{ textAlign: 'center', maxWidth: '500px' }}>
        <h2 className="kbc-title" style={{ fontSize: '2.5rem' }}>Game Over</h2>
        
        <div style={{ margin: '2rem 0' }}>
          <div style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Your Score</div>
          <div style={{ fontSize: '4rem', fontWeight: 'bold', color: 'var(--accent-gold-solid)' }}>
            {score}/{total}
          </div>
        </div>

        <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', fontStyle: 'italic' }}>
          "{message}"
        </p>

        <button className="btn-primary" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
};

export default Result;
