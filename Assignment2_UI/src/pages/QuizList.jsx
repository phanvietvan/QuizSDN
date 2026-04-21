import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchQuizzes } from '../store/quizSlice';

function QuizList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, loading, error } = useSelector((state) => state.quiz);

  useEffect(() => {
    dispatch(fetchQuizzes());
  }, [dispatch]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
  
  if (error) return (
    <div className="max-w-2xl mx-auto mt-12 p-6 bg-error-container text-on-error-container rounded-2xl border border-error/10">
        <div className="flex items-center gap-3">
            <span className="material-symbols-outlined">error</span>
            <span className="font-bold">System Error: {error}</span>
        </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-8 pt-12 pb-24 font-body">
      <header className="mb-12 flex justify-between items-end">
        <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-on-surface">
                Knowledge <span className="text-primary">Expeditions</span>
            </h1>
            <p className="text-on-surface-variant mt-2">Select an assessment architecture to begin your journey.</p>
        </div>
        <div className="bg-surface-container-high px-4 py-2 rounded-full text-xs font-black text-primary uppercase tracking-widest border border-outline-variant/10">
            {list.length} Modules Available
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {list.map((quiz) => (
          <div key={quiz._id} className="group relative overflow-hidden bg-surface-container-lowest rounded-2xl p-8 shadow-[0_4px_12px_rgba(0,62,199,0.04)] hover:shadow-[0_24px_48px_rgba(0,62,199,0.08)] transition-all duration-500 border border-outline-variant/5 border-b-4 border-b-transparent hover:border-b-primary">
            {/* Subtle Gradient Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full pointer-events-none transform group-hover:scale-150 transition-all duration-700"></div>
            
            <div className="relative z-10">
                <div className="w-12 h-12 bg-primary-fixed flex items-center justify-center rounded-xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>quiz</span>
                </div>
                
                <h2 className="text-2xl font-bold tracking-tight mb-3 text-on-surface group-hover:text-primary transition-colors">{quiz.title}</h2>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-8 line-clamp-2">
                    {quiz.description || "No description provided. Experience this module to uncover its challenges."}
                </p>
                
                <div className="flex justify-between items-center pt-6 border-t border-outline-variant/10">
                    <div className="flex items-center gap-2 text-on-surface-variant">
                        <span className="material-symbols-outlined text-[18px]">database</span>
                        <span className="text-xs font-bold uppercase tracking-widest">{quiz.questions?.length || 0} Questions</span>
                    </div>
                    <button 
                        onClick={() => navigate(`/quiz/${quiz._id}`)}
                        className="bg-primary-fixed hover:bg-primary text-on-primary-fixed hover:text-white px-6 py-2 rounded-full font-bold text-xs transition-all duration-300 transform active:scale-95 flex items-center gap-2"
                    >
                        Take Quiz
                        <span className="material-symbols-outlined text-[14px]">play_arrow</span>
                    </button>
                </div>
            </div>
          </div>
        ))}
        {list.length === 0 && (
            <div className="col-span-full py-20 bg-surface-container-low rounded-3xl border-2 border-dashed border-outline-variant/20 flex flex-col items-center">
                <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">folder_open</span>
                <p className="text-on-surface-variant font-bold">No quiz architectural modules deployed yet.</p>
            </div>
        )}
      </div>
    </div>
  );
}

export default QuizList;
