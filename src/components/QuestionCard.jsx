import React from 'react';

const QuestionCard = ({ question, selectedAnswer, onAnswerSelect, showResult, isSkipped }) => {
  const handleOptionClick = (index) => {
    if (!showResult && !isSkipped) {
      onAnswerSelect(index);
    }
  };

  const getOptionStyle = (index) => {
    if (!showResult && !isSkipped) {
      return {
        backgroundColor: selectedAnswer === index ? '#e3f2fd' : '#fafcfb',
        border: selectedAnswer === index ? '2px solid #2c6e5c' : '1px solid #e0e0e0'
      };
    }
    
    if (isSkipped) {
      return {
        backgroundColor: '#fff8e1',
        border: '1px solid #ff9800',
        opacity: 0.7
      };
    }
    
    if (index === question.correct) {
      return { backgroundColor: '#c8e6c9', border: '2px solid #4caf50' };
    }
    
    if (selectedAnswer === index && selectedAnswer !== question.correct) {
      return { backgroundColor: '#ffcdd2', border: '2px solid #f44336' };
    }
    
    return { backgroundColor: '#fafcfb', border: '1px solid #e0e0e0' };
  };

  const getLetterStyle = (idx) => {
    if (isSkipped) {
      return {
        backgroundColor: '#ff9800',
        color: 'white'
      };
    }
    if (selectedAnswer === idx) {
      return {
        backgroundColor: '#2c6e5c',
        color: 'white'
      };
    }
    if (showResult && idx === question.correct) {
      return {
        backgroundColor: '#4caf50',
        color: 'white'
      };
    }
    return {
      backgroundColor: '#e0e0e0',
      color: 'white'
    };
  };

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
        paddingBottom: '12px',
        borderBottom: '2px solid #c9a03d',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <span style={{
          backgroundColor: '#eef2f0',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: 'bold',
          color: '#2c6e5c'
        }}>
          Question {question.id} / 50
        </span>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {isSkipped && (
            <span style={{
              backgroundColor: '#ff9800',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 'bold',
              color: '#0b2b26'
            }}>
              ⏭ Skipped
            </span>
          )}
          <span style={{
            color: '#1c4e43',
            fontSize: '14px'
          }}>
            ⭐ 1 Question = 1 Minute
          </span>
        </div>
      </div>

      <h3 style={{
        fontSize: '18px',
        lineHeight: 1.4,
        marginBottom: '20px',
        color: '#1c2e2a',
        opacity: isSkipped ? 0.7 : 1
      }}>
        {question.text}
      </h3>

      {isSkipped && (
        <div style={{
          backgroundColor: '#fff8e1',
          padding: '12px 16px',
          borderRadius: '10px',
          marginBottom: '15px',
          borderLeft: '4px solid #ff9800',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '16px', marginRight: '8px' }}>⏭</span>
          <span style={{ color: '#e65100', fontWeight: '500' }}>
            This question was skipped. You can go back to answer it or continue to next question.
          </span>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {question.options.map((option, idx) => (
          <div
            key={idx}
            onClick={() => handleOptionClick(idx)}
            style={{
              ...getOptionStyle(idx),
              padding: '14px 16px',
              borderRadius: '12px',
              cursor: (showResult || isSkipped) ? 'default' : 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <span style={{
              display: 'inline-block',
              width: '28px',
              height: '28px',
              ...getLetterStyle(idx),
              textAlign: 'center',
              lineHeight: '28px',
              borderRadius: '50%',
              marginRight: '12px',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              {String.fromCharCode(65 + idx)}
            </span>
            <span style={{ color: '#1f2f2c', opacity: isSkipped ? 0.6 : 1 }}>
              {option}
            </span>
          </div>
        ))}
      </div>

      {isSkipped && (
        <div style={{
          marginTop: '15px',
          padding: '10px',
          backgroundColor: '#f5f5f5',
          borderRadius: '8px',
          textAlign: 'center',
          fontSize: '12px',
          color: '#6f8f88'
        }}>
          💡 Tip: You can use Previous button to go back and answer this question
        </div>
      )}
    </div>
  );
};

export default QuestionCard;