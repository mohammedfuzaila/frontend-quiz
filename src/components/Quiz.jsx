import React, { useState, useEffect } from 'react';

const Quiz = ({ onComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await fetch('https://backend-quiz-r68d.onrender.com/api/questions/');
      if (!response.ok) throw new Error('Failed to fetch questions');
      const data = await response.json();
      setQuestions(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleAnswer = (optionKey) => {
    if (isAnswered) return;
    
    setSelectedAnswer(optionKey);
    setIsAnswered(true);

    const currentQuestion = questions[currentIndex];
    if (optionKey === currentQuestion.correct_answer.toLowerCase()) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        onComplete(score + (optionKey === currentQuestion.correct_answer.toLowerCase() ? 1 : 0), questions.length);
      }
    }, 1500);
  };

  if (loading) return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div className="kbc-title" style={{ fontSize: '2rem' }}>Loading Questions...</div>
    </div>
  );

  if (error) return (
    <div className="container" style={{ textAlign: 'center' }}>
      <div className="glass-card">
        <h2 style={{ color: 'var(--error)' }}>Error</h2>
        <p>{error}</p>
        <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={fetchQuestions}>Retry</button>
      </div>
    </div>
  );

  if (questions.length === 0) return null;

  const currentQuestion = questions[currentIndex];
  const options = [
    { key: 'a', text: currentQuestion.option_a },
    { key: 'b', text: currentQuestion.option_b },
    { key: 'c', text: currentQuestion.option_c },
    { key: 'd', text: currentQuestion.option_d },
  ];

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', color: 'var(--accent-gold-solid)', fontWeight: 'bold' }}>
        <span>Question {currentIndex + 1} of {questions.length}</span>
        <span>Score: {score}</span>
      </div>

      <div className="glass-card animate-fade-in" key={currentIndex}>
        <h2 style={{ fontSize: '1.8rem', textAlign: 'center', marginBottom: '3rem', lineHeight: '1.4' }}>
          {currentQuestion.question}
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {options.map((opt) => {
            let bgColor = 'var(--glass)';
            let borderColor = 'var(--glass-border)';
            
            if (isAnswered) {
              if (opt.key === currentQuestion.correct_answer.toLowerCase()) {
                bgColor = 'rgba(16, 185, 129, 0.2)';
                borderColor = 'var(--success)';
              } else if (selectedAnswer === opt.key) {
                bgColor = 'rgba(239, 68, 68, 0.2)';
                borderColor = 'var(--error)';
              }
            }

            return (
              <button
                key={opt.key}
                onClick={() => handleAnswer(opt.key)}
                disabled={isAnswered}
                style={{
                  background: bgColor,
                  border: `2px solid ${borderColor}`,
                  borderRadius: '12px',
                  padding: '1.5rem',
                  color: '#fff',
                  fontSize: '1.1rem',
                  cursor: isAnswered ? 'default' : 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  textAlign: 'left'
                }}
                className={!isAnswered ? 'option-hover' : ''}
              >
                <span style={{ color: 'var(--accent-gold-solid)', fontWeight: 'bold' }}>{opt.key.toUpperCase()}:</span>
                {opt.text}
              </button>
            );
          })}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .option-hover:hover {
          background: rgba(255, 255, 255, 0.1) !important;
          border-color: var(--accent-gold-solid) !important;
          transform: scale(1.02);
        }
      `}} />
    </div>
  );
};

export default Quiz;
