import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function TakeQuiz() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:3000/quizzes/${quizId}`)
      .then(res => {
        setQuiz(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [quizId]);

  const handleSelect = (qIdx, optIdx) => {
    setSelectedAnswers({ ...selectedAnswers, [qIdx]: optIdx });
  };

  const calculateResults = () => {
    let finalScore = 0;
    quiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswerIndex) {
        finalScore++;
      }
    });
    setScore(finalScore);
    setIsFinished(true);
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[80vh]">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!quiz || quiz.questions.length === 0) return (
    <div className="max-w-xl mx-auto mt-20 text-center p-12 bg-white rounded-3xl shadow">
        <h2 className="text-2xl font-bold mb-4">Quiz Architecture Invalid</h2>
        <p className="text-on-surface-variant mb-8">This module has no questions deployed yet.</p>
        <button onClick={() => navigate('/')} className="bg-primary text-white px-8 py-3 rounded-full font-bold">Return Home</button>
    </div>
  );

  const currentQ = quiz.questions[currentIdx];
  const progress = ((currentIdx + 1) / quiz.questions.length) * 100;

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-6 text-center animate-in fade-in zoom-in duration-500">
        <div className="bg-white p-12 rounded-[2.5rem] shadow-[0_32px_80px_rgba(0,62,199,0.1)] border border-primary/5 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary to-secondary"></div>
            <div className="w-24 h-24 bg-primary-container rounded-full flex items-center justify-center mx-auto mb-8">
                <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
            </div>
            <h1 className="text-4xl font-black text-on-surface mb-2 tracking-tight">Expedition Complete!</h1>
            <p className="text-on-surface-variant font-medium mb-10">You've successfully mastered the {quiz.title} module.</p>
            
            <div className="grid grid-cols-2 gap-6 mb-12">
                <div className="bg-surface-container-low p-6 rounded-2xl">
                    <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Final Score</div>
                    <div className="text-5xl font-black text-on-surface">{score} <span className="text-lg opacity-40">/ {quiz.questions.length}</span></div>
                </div>
                <div className="bg-surface-container-low p-6 rounded-2xl">
                    <div className="text-[10px] font-black uppercase tracking-widest text-secondary mb-1">Accuracy</div>
                    <div className="text-5xl font-black text-on-surface">{Math.round((score / quiz.questions.length) * 100)}%</div>
                </div>
            </div>
            
            <button 
                onClick={() => navigate('/')}
                className="w-full py-5 bg-primary text-white font-black rounded-2xl hover:shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3"
            >
                Return to Mission Control
                <span className="material-symbols-outlined">restart_alt</span>
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-8 pt-12 pb-24 font-body animate-in slide-in-from-bottom duration-500">
      <header className="mb-12">
        <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
                <span className="bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Active Level</span>
                <h2 className="text-xl font-bold text-on-surface">{quiz.title}</h2>
            </div>
            <div className="text-sm font-bold text-on-surface-variant italic">
                Question <span className="text-primary">{currentIdx + 1}</span> of {quiz.questions.length}
            </div>
        </div>
        <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
            <div 
                className="h-full bg-primary transition-all duration-700 ease-out shadow-[0_0_15px_rgba(0,82,255,0.4)]"
                style={{ width: `${progress}%` }}
            ></div>
        </div>
      </header>

      <main className="bg-surface-container-lowest rounded-[2rem] p-10 md:p-16 shadow-[0_24px_48px_rgba(0,62,199,0.06)] border border-outline-variant/10">
        <h3 className="text-3xl font-extrabold text-on-surface leading-tight mb-12 tracking-tight">
            {currentQ.text}
        </h3>

        <div className="grid grid-cols-1 gap-4">
            {currentQ.options.map((opt, i) => {
                const isSelected = selectedAnswers[currentIdx] === i;
                return (
                    <button 
                        key={i}
                        onClick={() => handleSelect(currentIdx, i)}
                        className={`group relative w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between ${
                            isSelected 
                            ? 'bg-primary text-white border-primary shadow-xl shadow-primary/20 -translate-y-1' 
                            : 'bg-surface-container-low border-transparent hover:border-outline-variant/30 text-on-surface'
                        }`}
                    >
                        <div className="flex items-center gap-6">
                            <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm transition-colors ${
                                isSelected ? 'bg-white text-primary' : 'bg-surface-container-high text-on-surface-variant'
                            }`}>
                                {String.fromCharCode(65 + i)}
                            </span>
                            <span className="font-bold text-lg">{opt}</span>
                        </div>
                        {isSelected && <span className="material-symbols-outlined animate-in zoom-in" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>}
                    </button>
                )
            })}
        </div>

        <footer className="mt-16 flex justify-between items-center">
            <button 
                onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
                disabled={currentIdx === 0}
                className={`flex items-center gap-2 font-bold transition-all ${currentIdx === 0 ? 'opacity-0 pointer-events-none' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
                <span className="material-symbols-outlined">arrow_back</span>
                Previous
            </button>
            
            {currentIdx < quiz.questions.length - 1 ? (
                <button 
                    onClick={() => setCurrentIdx(prev => prev + 1)}
                    disabled={selectedAnswers[currentIdx] === undefined}
                    className={`bg-primary text-white px-10 py-4 rounded-full font-black shadow-lg transition-all flex items-center gap-3 ${selectedAnswers[currentIdx] === undefined ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:shadow-2xl hover:-translate-y-1 active:scale-95'}`}
                >
                    Next Logic
                    <span className="material-symbols-outlined">arrow_forward</span>
                </button>
            ) : (
                <button 
                    onClick={calculateResults}
                    disabled={selectedAnswers[currentIdx] === undefined}
                    className={`bg-secondary text-white px-12 py-4 rounded-full font-black shadow-lg transition-all flex items-center gap-3 ${selectedAnswers[currentIdx] === undefined ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:shadow-2xl hover:-translate-y-1 active:scale-95 animate-pulse'}`}
                >
                    Final Submission
                    <span className="material-symbols-outlined">rocket_launch</span>
                </button>
            )}
        </footer>
      </main>
    </div>
  );
}

export default TakeQuiz;
