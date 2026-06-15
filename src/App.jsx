import React, { useState, useEffect } from 'react';
import QuestionCard from './components/QuestionCard';
import Timer from './components/Timer';
import Explanation from './components/Explanation';
import NavigationButtons from './components/NavigationButtons';
import WelcomePage from './components/WelcomePage';
import { questions } from './data/questions';
import './index.css';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [skipped, setSkipped] = useState([]);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(90);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showQuiz, setShowQuiz] = useState(false);

  const currentQuestion = questions[currentIndex];
  const selectedAnswer = answers[currentIndex];
  const isAnswered = selectedAnswer !== undefined;

  useEffect(() => {
    setShowResult(false);
    setTimeLeft(90);
  }, [currentIndex]);

  const handleAnswer = (answerIndex) => {
    if (!isAnswered) {
      setAnswers({ ...answers, [currentIndex]: answerIndex });
      setShowResult(true);
    }
  };

  const handleTimeUp = () => {
    if (!isAnswered) {
      setAnswers({ ...answers, [currentIndex]: null });
      setShowResult(true);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleSkip = () => {
    const currentQ = questions[currentIndex];
    setSkipped((prev) => [...prev, currentQ.id]);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleStartQuiz = () => {
    setShowWelcome(false);
    setShowQuiz(true);
  };

  const totalScore = Object.entries(answers).reduce((score, [idx, ans]) => {
    if (ans !== null && ans === questions[parseInt(idx)].correct) return score + 1;
    return score;
  }, 0);

  if (quizCompleted) {
    return (
      <div className="app-container">
        <div className="card-root">
          <div className="medical-card">
            <div className="card-header">
              <div className="title-name">Your<span>Result</span></div>
              <div className="specialty">PassMedicine Respiratory Quiz</div>
            </div>
            <div style={{ padding: '40px', textAlign: 'center' }}>
              <div style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: '#c9a03d',
                marginBottom: '20px'
              }}>
                {totalScore} / {questions.length}
              </div>
              <p style={{ fontSize: '20px', marginBottom: '10px' }}>
                {totalScore === questions.length ? '🏆 Exellent! You aced it!' :
                  totalScore >= questions.length / 2 ? '👍 Good job! Keep practicing' :
                    '📚 You need more practice'}
              </p>
              <p style={{ color: '#6f8f88' }}>
                Percentage: {Math.round((totalScore / questions.length) * 100)}%
              </p>
              <button
                onClick={() => window.location.reload()}
                style={{
                  marginTop: '30px',
                  padding: '12px 30px',
                  backgroundColor: '#0b2b26',
                  color: 'white',
                  border: 'none',
                  borderRadius: '40px',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                Restart Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="card-root">
        <div className="medical-card">
          {showWelcome && <WelcomePage onStart={handleStartQuiz} />}

          {showQuiz && (
            <>
              <div className="card-header">
                <div className="header-badge">
                  <span className="badge-pass">PASSMEDICINE RESPIRATORY</span>
                  <span className="date">Internal Medicine • 2026</span>
                </div>
                <div className="title-name">
                  Muhammad<span>Qadder</span>
                </div>
                <div className="specialty">
                  MCQ QUIZ SYSTEM • 50 QUESTIONS
                </div>
              </div>

              <div className="editor-row">
                <div className="editor-info">
                  📝 EDITED BY <strong>DR. JAMIL ALRAJHI</strong>
                </div>
                <div className="timer-wrapper">
                  <Timer
                    timeLeft={timeLeft}
                    onTimeUp={handleTimeUp}
                    questionId={currentIndex}
                  />
                </div>
              </div>

              {/* 👇 YAHAN SEARCH BAR ADD KARO - SIRF YAHI ADD HOGA */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                marginTop: '10px',
                marginBottom: '5px',
                padding: '8px',
                backgroundColor: '#f4f9f8',
                borderRadius: '40px'
              }}>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const qNo = parseInt(formData.get('questionNo'));
                  if (qNo >= 1 && qNo <= questions.length) {
                    setCurrentIndex(qNo - 1);
                    setShowResult(false);
                    setTimeLeft(90);
                  } else {
                    alert(`Question number must be between 1 and ${questions.length}`);
                  }
                  e.target.reset();
                }} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', color: '#0b2b26' }}>🔍 Go to Question:</span>
                  <input
                    type="number"
                    name="questionNo"
                    min="1"
                    max={questions.length}
                    placeholder={`1-${questions.length}`}
                    style={{
                      width: '80px',
                      padding: '8px 12px',
                      borderRadius: '30px',
                      border: '1px solid #c9a03d',
                      textAlign: 'center',
                      outline: 'none'
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      backgroundColor: '#c9a03d',
                      border: 'none',
                      borderRadius: '30px',
                      padding: '8px 20px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      color: '#0b2b26'
                    }}
                  >
                    Go
                  </button>
                  <span style={{ fontSize: '12px', color: '#6f8f88' }}>
                    Current: {currentIndex + 1}
                  </span>
                </form>
              </div>

              <div className="card-body">
                <QuestionCard
                  question={currentQuestion}
                  selectedAnswer={selectedAnswer}
                  onAnswerSelect={handleAnswer}
                  showResult={showResult}
                />

                <Explanation
                  explanation={currentQuestion.explanation}
                  selectedOption={selectedAnswer}
                  correctOption={currentQuestion.correct}
                  show={showResult}
                  isSkipped={skipped.includes(currentQuestion.id)}
                />

                <NavigationButtons
                  onSkip={handleSkip}
                  onNext={handleNext}
                  onPrevious={handlePrevious}
                  hasNext={true}
                  hasPrevious={currentIndex > 0}
                  answered={showResult}
                />

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>
                <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '12px', color: '#6f8f88' }}>
                  Question {currentIndex + 1} / {questions.length} completed
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;