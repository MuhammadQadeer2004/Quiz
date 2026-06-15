import React from 'react';

const WelcomePage = ({ onStart }) => {
  return (
    <div style={{
      textAlign: 'center',
      padding: '40px 20px',
      background: 'linear-gradient(135deg, #0b2b26 0%, #1a4a42 100%)',
      borderRadius: '24px',
      color: 'white'
    }}>
      {/* Logo/Badge */}
      <div style={{
        display: 'inline-block',
        backgroundColor: '#c9a03d',
        padding: '8px 20px',
        borderRadius: '40px',
        marginBottom: '30px',
        fontSize: '14px',
        fontWeight: 'bold',
        color: '#0b2b26'
      }}>
        🏥 PASSMEDICINE RESPIRATORY
      </div>

      {/* Main Title */}
      <h1 style={{
        fontSize: '2.5rem',
        marginBottom: '15px',
        fontWeight: '700'
      }}>
        Muhammad <span style={{ color: '#c9a03d' }}>Qadeer</span>
      </h1>
      
      <p style={{
        fontSize: '1.1rem',
        marginBottom: '30px',
        opacity: 0.9
      }}>
        MCQ QUIZ SYSTEM • RESPIRATORY MEDICINE
      </p>

      {/* Decorative Line */}
      <div style={{
        width: '80px',
        height: '3px',
        backgroundColor: '#c9a03d',
        margin: '0 auto 30px auto'
      }}></div>

      {/* Description */}
      <div style={{
        maxWidth: '500px',
        margin: '0 auto 30px auto',
        fontSize: '1rem',
        lineHeight: '1.6',
        opacity: 0.9
      }}>
        <p>📚 Test your knowledge in Respiratory Medicine</p>
        <p>⏱️ 90 seconds per question</p>
        <p>📝 9 multiple choice questions</p>
      </div>

      {/* Instructions Box */}
      <div style={{
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: '16px',
        padding: '20px',
        marginBottom: '35px',
        textAlign: 'left',
        maxWidth: '450px',
        margin: '0 auto 35px auto'
      }}>
        <h3 style={{
          fontSize: '1rem',
          marginBottom: '12px',
          color: '#c9a03d',
          textAlign: 'center'
        }}>
          📖 Instructions
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
          <div>✓ Select the correct answer from 4 options</div>
          <div>✓ Each question has a 90-second timer</div>
          <div>✓ Use Skip to move forward, Previous to go back</div>
          <div>✓ Green = Correct, Red = Incorrect</div>
          <hr style={{ margin: '8px 0', borderColor: 'rgba(255,255,255,0.2)' }} />
          <div style={{ textAlign: 'center', fontStyle: 'italic' }}>
            "Edited by <strong>DR. JAMIL ALRAJHI</strong>"
          </div>
        </div>
      </div>

      {/* Start Button */}
      <button
        onClick={onStart}
        style={{
          backgroundColor: '#c9a03d',
          color: '#0b2b26',
          border: 'none',
          padding: '14px 42px',
          fontSize: '18px',
          fontWeight: 'bold',
          borderRadius: '50px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(1.05)';
          e.target.style.backgroundColor = '#d4af47';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)';
          e.target.style.backgroundColor = '#c9a03d';
        }}
      >
        🚀 Start Quiz!
      </button>

      {/* Footer */}
      <div style={{
        marginTop: '35px',
        fontSize: '12px',
        opacity: 0.6
      }}>
        Internal Medicine • Respiratory Module • 2026
      </div>
    </div>
  );
};

export default WelcomePage;