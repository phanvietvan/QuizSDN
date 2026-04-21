import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchQuizzes } from '../store/quizSlice';
import { fetchQuestions } from '../store/questionSlice';

function Dashboard() {
  const dispatch = useDispatch();
  const { list: quizzes } = useSelector((state) => state.quiz);
  const { list: questions } = useSelector((state) => state.questions);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchQuizzes());
    dispatch(fetchQuestions());
  }, [dispatch]);

  const stats = [
    { label: 'Total Quizzes', value: quizzes.length, icon: 'quiz', color: 'bg-primary' },
    { label: 'Total Questions', value: questions.length, icon: 'database', color: 'bg-success' },
    { label: 'Avg Questions/Quiz', value: quizzes.length ? (questions.length / quizzes.length).toFixed(1) : 0, icon: 'analytics', color: 'bg-warning' },
    { label: 'Account Type', value: user?.admin ? 'Administrator' : 'Ordinary User', icon: 'verified_user', color: 'bg-info' },
  ];

  return (
    <div className="py-12">
      <h2 className="text-5xl font-black mb-12 tracking-tighter">System <span className="gradient-text">Overview</span></h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface-container-lowest p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-outline-variant/10 hover-lift">
            <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg`}>
              <span className="material-symbols-outlined text-2xl">{stat.icon}</span>
            </div>
            <h4 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">{stat.label}</h4>
            <div className="text-4xl font-black text-on-surface tracking-tight">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-surface-container-low p-10 rounded-[2.5rem] border border-outline-variant/10 relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-3xl">analytics</span>
            Architecture Status
          </h3>
          <p className="text-lg text-on-surface-variant font-medium leading-relaxed max-w-2xl">
            Identity verified for <span className="text-primary font-black uppercase tracking-tight">{user?.username}</span>. 
            The system core is operating within nominal parameters. Assessment deployment modules are active.
          </p>
        </div>
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      </div>
    </div>
  );
}

export default Dashboard;
