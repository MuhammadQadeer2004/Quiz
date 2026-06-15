import React from 'react';

const NavigationButtons = ({ onSkip, onNext, onPrevious, hasNext, hasPrevious, answered }) => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
      gap: '12px',
      flexWrap: 'wrap'
    }}>
      <button
        onClick={onPrevious}
        disabled={!hasPrevious}
        style={{
          padding: '10px 20px',
          backgroundColor: !hasPrevious ? '#ccc' : '#607d8b',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: !hasPrevious ? 'not-allowed' : 'pointer',
          fontSize: '16px'
        }}
      >
        ⬅ Previous
      </button>
      
      <button
        onClick={onSkip}
        disabled={!hasNext}
        style={{
          padding: '10px 30px',
          backgroundColor: !hasNext ? '#ccc' : '#ff9800',
          color: '#0b2b26',
          border: 'none',
          borderRadius: '8px',
          cursor: !hasNext ? 'not-allowed' : 'pointer',
          fontWeight: 'bold',
          fontSize: '16px'
        }}
      >
        ⏭ Skip
      </button>

      <button
        onClick={onNext}
        disabled={!hasNext}
        style={{
          padding: '10px 30px',
          backgroundColor: !hasNext ? '#ccc' : '#c9a03d',
          color: '#0b2b26',
          border: 'none',
          borderRadius: '8px',
          cursor: !hasNext ? 'not-allowed' : 'pointer',
          fontWeight: 'bold',
          fontSize: '16px'
        }}
      >
        Next ➡
      </button>
    </div>
  );
};

export default NavigationButtons;