import React, { useState } from 'react';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Result from './components/Result';

function App() {
  const [gameState, setGameState] = useState('HOME'); // HOME, QUIZ, RESULT
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const startQuiz = () => {
    setGameState('QUIZ');
    setScore(0);
  };

  const endQuiz = (finalScore, total) => {
    setScore(finalScore);
    setTotalQuestions(total);
    setGameState('RESULT');
  };

  const restartQuiz = () => {
    setGameState('HOME');
  };

  return (
    <div className="app-container">
      {gameState === 'HOME' && <Home onStart={startQuiz} />}
      {gameState === 'QUIZ' && <Quiz onComplete={endQuiz} />}
      {gameState === 'RESULT' && (
        <Result score={score} total={totalQuestions} onRestart={restartQuiz} />
      )}
    </div>
  );
}

export default App;
