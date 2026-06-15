import React from 'react';

const Explanation = ({ explanation, selectedOption, correctOption, show }) => {
  if (!show) return null;

  const isCorrect = selectedOption === correctOption;

  return (
    <div style={{
      marginTop: '20px',
      padding: '16px',
      backgroundColor: isCorrect ? '#e8f5e9' : '#ffebee',
      borderLeft: `4px solid ${isCorrect ? '#4caf50' : '#f44336'}`,
      borderRadius: '8px',
      fontFamily: 'sans-serif'
    }}>
      {/* <strong style={{ color: isCorrect ? '#2e7d32' : '#c62828' }}>
        {isCorrect ? '✓ صحیح جواب! (Correct!)' : '✗ غلط جواب! (Incorrect!)'}
      </strong> */}
      <p style={{ marginTop: '8px', marginBottom: 0, lineHeight: 1.5 }}>
        {explanation}
      </p>
    </div>
  );
};

export default Explanation;

