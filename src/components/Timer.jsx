import React, { useState, useEffect } from 'react';

const Timer = ({ timeLeft, onTimeUp, questionId }) => {
  const [remaining, setRemaining] = useState(timeLeft);

  useEffect(() => {
    setRemaining(timeLeft);
  }, [questionId, timeLeft]);

  useEffect(() => {
    if (remaining <= 0) {
      onTimeUp();
      return;
    }
    const timer = setInterval(() => {
      setRemaining(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [remaining, onTimeUp]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
//   const seconds = remaining % 100;

  return (
    <div style={{
      backgroundColor: remaining < 10 ? '#ff4444' : '#2c6e5c',
      color: 'white',
      padding: '8px 16px',
      borderRadius: '40px',
      fontFamily: 'monospace',
      fontSize: '1.2rem',
      fontWeight: 'bold',
      textAlign: 'center'
    }}>
      ⏱️ Left Time : {minutes}:{seconds.toString().padStart(2, '0')}
    </div>

  );
};

export default Timer;