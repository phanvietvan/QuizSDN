import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchQuizzes, deleteQuiz, createQuiz, updateQuiz } from '../store/quizSlice';

function AdminDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, loading } = useSelector((state) => state.quiz);
  
  const [showModal, setShowModal] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '' });

  useEffect(() => {
    dispatch(fetchQuizzes());
  }, [dispatch]);

  const handleOpenModal = (quiz = null) => {
    if (quiz) {
      setEditingQuiz(quiz);
      setFormData({ title: quiz.title, description: quiz.description });
    } else {
      setEditingQuiz(null);
      setFormData({ title: '', description: '' });
    }
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingQuiz) {
      dispatch(updateQuiz({ id: editingQuiz._id, quizData: formData }));
    } else {
      dispatch(createQuiz(formData));
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this quiz?')) {
      dispatch(deleteQuiz(id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8 pt-12 pb-24 font-body">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-5xl font-black tracking-tighter">
            Control <span className="gradient-text">Center</span>
          </h1>
          <p className="text-on-surface-variant mt-2 font-medium">Manage your assessment architecture and quiz deployments with precision.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-3 shadow-[0_12px_24px_rgba(0,62,199,0.2)] hover-lift"
        >
          <span className="material-symbols-outlined">add</span>
          Initialize New Quiz
        </button>
      </header>

      {/* Modern Table / Grid for Admin Quizzes */}
      <div className="bg-surface-container-lowest rounded-2xl shadow-[0_32px_100px_rgba(0,0,0,0.06)] border border-outline-variant/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low/50 border-b border-outline-variant/10">
                <th className="px-8 py-6 text-[11px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Identity & Title</th>
                <th className="px-8 py-6 text-[11px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Description</th>
                <th className="px-8 py-6 text-[11px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Volume</th>
                <th className="px-8 py-6 text-[11px] font-black uppercase tracking-[0.2em] text-on-surface-variant text-center">Infrastructure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {list.map((quiz) => (
                <tr key={quiz._id} className="group hover:bg-surface-container-low transition-all duration-300">
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-primary-fixed flex items-center justify-center rounded-xl shadow-inner">
                        <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-on-surface text-xl tracking-tight leading-none mb-1">{quiz.title}</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary/60">Deployment ID: {quiz._id.slice(-6)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-8">
                    <p className="text-on-surface-variant text-sm line-clamp-2 max-w-md font-medium leading-relaxed">{quiz.description || 'Architectural specs pending.'}</p>
                  </td>
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-3">
                       <span className="w-10 h-10 bg-surface-container-highest rounded-xl flex items-center justify-center text-sm font-black shadow-sm">{quiz.questions?.length || 0}</span>
                       <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">Questions</span>
                    </div>
                  </td>
                  <td className="px-8 py-8">
                    <div className="flex items-center justify-center gap-3">
                      <button 
                        onClick={() => navigate(`/admin/questions/${quiz._id}`)}
                        className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-highest text-on-surface rounded-full font-bold text-xs hover:bg-primary hover:text-white hover-lift"
                      >
                        <span className="material-symbols-outlined text-sm">settings_input_component</span>
                        Manage
                      </button>
                      <button 
                         onClick={() => handleOpenModal(quiz)}
                         className="p-2.5 text-on-surface-variant hover:text-primary transition-all hover:scale-110"
                      >
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                      <button 
                        onClick={() => handleDelete(quiz._id)}
                        className="p-2.5 text-on-surface-variant hover:text-error transition-all hover:scale-110"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {list.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-8 py-20 text-center">
                      <span className="material-symbols-outlined text-4xl text-outline-variant mb-2">inbox</span>
                      <p className="text-on-surface-variant font-body">Architecture is currently empty.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal - Modern Design */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-on-surface/20 backdrop-blur-sm">
          <div className="bg-surface-container-lowest w-full max-w-lg rounded-xl shadow-[0_40px_100px_rgba(0,0,0,0.2)] overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-outline-variant/10 flex justify-between items-center bg-primary text-white">
              <h2 className="text-2xl font-bold">{editingQuiz ? 'Refactor Quiz' : 'Initialize Quiz Architecture'}</h2>
              <button 
                onClick={() => setShowModal(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Title</label>
                <input 
                  type="text" 
                  className="w-full p-4 bg-surface-container-high rounded-lg border-0 ring-1 ring-outline-variant/15 focus:ring-2 focus:ring-primary outline-none transition-all" 
                  value={formData.title} 
                  onChange={(e) => setFormData({...formData, title: e.target.value})} 
                  placeholder="E.g. System Design Foundation"
                  required 
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Description</label>
                <textarea 
                  rows="3" 
                  className="w-full p-4 bg-surface-container-high rounded-lg border-0 ring-1 ring-outline-variant/15 focus:ring-2 focus:ring-primary outline-none transition-all" 
                  value={formData.description} 
                  onChange={(e) => setFormData({...formData, description: e.target.value})} 
                  placeholder="Architectural context for this assessment..."
                />
              </div>
              <div className="flex justify-end gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="px-6 py-3 font-bold text-on-surface hover:bg-surface-container-high rounded-full transition-all"
                >
                  Abadon
                </button>
                <button 
                  type="submit" 
                  className="px-8 py-3 bg-primary text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
                >
                  {editingQuiz ? 'Sync Changes' : 'Execute Creation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
