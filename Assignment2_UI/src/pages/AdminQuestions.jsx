import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchQuestions, updateQuestion, deleteQuestion } from '../store/questionSlice';
import axios from 'axios';

function AdminQuestions() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.questions);
  const { token } = useSelector((state) => state.auth);
  
  const [quizInfo, setQuizInfo] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showExistingModal, setShowExistingModal] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [editingQ, setEditingQ] = useState(null);
  const [formData, setFormData] = useState({
    text: '',
    options: ['', '', '', ''],
    correctAnswerIndex: 0,
    keywords: ''
  });

  useEffect(() => {
    dispatch(fetchQuestions());
    axios.get(`http://localhost:3000/quizzes/${quizId}`).then(res => setQuizInfo(res.data));
  }, [dispatch, quizId]);

  // Lọc chỉ hiện câu hỏi thuộc Quiz này
  const quizQuestions = quizInfo?.questions || [];

  // Lọc những câu hỏi CHƯA nằm trong quiz này để thêm vào
  const availableQuestions = list.filter(q => !quizQuestions.some(qq => qq._id === q._id));

  const handleOpenExistingModal = () => {
    setSelectedQuestions([]);
    setShowExistingModal(true);
  };

  const handleAddExisting = async () => {
    if (selectedQuestions.length === 0) return;
    try {
      await axios.post(`http://localhost:3000/quizzes/${quizId}/questions`, {
        questionIds: selectedQuestions
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Reload data
      const res = await axios.get(`http://localhost:3000/quizzes/${quizId}`);
      setQuizInfo(res.data);
      setShowExistingModal(false);
    } catch (err) {
      alert("Error adding questions: " + (err.response?.data?.error || err.message));
    }
  };

  const toggleSelectQuestion = (id) => {
    setSelectedQuestions(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleOpenModal = (q = null) => {
    if (q) {
      setEditingQ(q);
      setFormData({
        text: q.text,
        options: [...q.options],
        correctAnswerIndex: q.correctAnswerIndex,
        keywords: q.keywords.join(', ')
      });
    } else {
      setEditingQ(null);
      setFormData({ text: '', options: ['', '', '', ''], correctAnswerIndex: 0, keywords: '' });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      keywords: formData.keywords.split(',').map(s => s.trim())
    };

    try {
      if (editingQ) {
        // UPDATE
        await dispatch(updateQuestion({ id: editingQ._id, data })).unwrap();
      } else {
        // CREATE & LINK TO QUIZ
        await axios.post(`http://localhost:3000/quizzes/${quizId}/question`, data, {
            headers: { Authorization: `Bearer ${token}` }
        });
      }
      // Reload data
      const res = await axios.get(`http://localhost:3000/quizzes/${quizId}`);
      setQuizInfo(res.data);
      setShowModal(false);
    } catch (err) {
      alert("Error: " + (err.response?.data?.err || err.message || "Action Denied"));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8 pt-12 pb-24 font-body">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <button onClick={() => navigate('/admin')} className="flex items-center gap-2 text-primary font-bold text-sm mb-4 hover:translate-x-[-4px] transition-transform">
            <span className="material-symbols-outlined text-sm">arrow_back</span> System Dashboard
          </button>
          <h1 className="text-5xl font-black tracking-tighter">
            Questions for <span className="gradient-text">{quizInfo?.title || 'Architecture'}</span>
          </h1>
        </div>
        <div className="flex gap-4">
          <button onClick={() => handleOpenExistingModal()} className="bg-surface-container-highest text-on-surface px-6 py-4 rounded-full font-bold inline-flex items-center gap-3 hover-lift border border-outline-variant/20">
            <span className="material-symbols-outlined">library_add</span> Bank Explorer
          </button>
          <button onClick={() => handleOpenModal()} className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-3 shadow-[0_12px_24px_rgba(0,62,199,0.2)] hover-lift">
            <span className="material-symbols-outlined">add_circle</span> New Question
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8">
        {quizQuestions.map((q, idx) => (
          <div key={idx} className="bg-surface-container-lowest rounded-2xl p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-outline-variant/10 hover:border-primary/20 transition-all duration-300">
            <div className="flex justify-between items-start mb-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                   <span className="bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Question {idx + 1}</span>
                   <div className="h-4 w-[1px] bg-outline-variant/30"></div>
                   {q.keywords?.map(k => <span key={k} className="text-[10px] font-bold text-primary tracking-widest uppercase opacity-70">#{k}</span>)}
                </div>
                <h3 className="text-2xl font-extrabold text-on-surface tracking-tight leading-tight">{q.text}</h3>
              </div>
              <div className="flex gap-3">
                <button onClick={() => handleOpenModal(q)} className="w-11 h-11 flex items-center justify-center text-secondary hover:bg-secondary/10 rounded-full transition-all hover:scale-110"><span className="material-symbols-outlined">edit</span></button>
                <button onClick={() => { if(window.confirm('Erase this data point?')) dispatch(deleteQuestion(q._id)).then(() => window.location.reload()) }} className="w-11 h-11 flex items-center justify-center text-error hover:bg-error/10 rounded-full transition-all hover:scale-110"><span className="material-symbols-outlined">delete</span></button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {q.options.map((opt, i) => (
                <div key={i} className={`p-5 rounded-2xl border-2 transition-all duration-300 flex items-start gap-4 ${i === q.correctAnswerIndex ? 'bg-primary/5 border-primary shadow-[0_8px_20px_rgba(0,62,199,0.1)]' : 'bg-surface-container-low border-transparent hover:border-outline-variant/30'}`}>
                   <div className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center font-black text-sm ${i === q.correctAnswerIndex ? 'bg-primary text-white' : 'bg-surface-container-highest text-on-surface-variant'}`}>{String.fromCharCode(65 + i)}</div>
                   <span className={`text-base font-bold ${i === q.correctAnswerIndex ? 'text-on-surface' : 'text-on-surface-variant'}`}>{opt}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        {quizQuestions.length === 0 && (
          <div className="bg-surface-container-low p-24 rounded-3xl text-center border-4 border-dashed border-outline-variant/10">
            <div className="w-20 h-20 bg-surface-container-highest rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-4xl text-outline-variant">inventory_2</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface mb-2">No architecture detected</h3>
            <p className="text-on-surface-variant font-medium max-w-md mx-auto">This quiz instance is currently devoid of assessment questions. Initialize your first question to begin.</p>
          </div>
        )}
      </div>

      {/* Existing Questions Modal */}
      {showExistingModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-on-surface/20 backdrop-blur-sm">
          <div className="bg-white w-full max-w-3xl max-h-[80vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="p-6 bg-secondary text-white flex justify-between items-center">
              <h2 className="text-xl font-bold">Question Bank Explorer</h2>
              <button onClick={() => setShowExistingModal(false)}><span className="material-symbols-outlined">close</span></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {availableQuestions.length > 0 ? (
                availableQuestions.map((q) => (
                  <div 
                    key={q._id} 
                    onClick={() => toggleSelectQuestion(q._id)}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-4 ${selectedQuestions.includes(q._id) ? 'border-primary bg-primary/5' : 'border-outline-variant/10 hover:border-primary/30'}`}
                  >
                    <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${selectedQuestions.includes(q._id) ? 'bg-primary border-primary text-white' : 'border-outline-variant'}`}>
                      {selectedQuestions.includes(q._id) && <span className="material-symbols-outlined text-sm font-bold">check</span>}
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">{q.text}</p>
                      <div className="flex gap-2 mt-1">
                        {q.keywords?.map(k => <span key={k} className="text-[10px] font-bold text-on-surface-variant opacity-60">#{k}</span>)}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-on-surface-variant font-medium">All bank questions are already deployed to this quiz.</p>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-outline-variant/10 flex justify-end gap-3 bg-light">
               <button onClick={() => setShowExistingModal(false)} className="px-6 py-2 font-bold text-on-surface">Cancel</button>
               <button 
                onClick={handleAddExisting}
                disabled={selectedQuestions.length === 0}
                className={`px-10 py-3 rounded-full font-bold shadow-lg transition-all ${selectedQuestions.length > 0 ? 'bg-primary text-white hover:scale-105 active:scale-95' : 'bg-outline-variant/20 text-outline-variant cursor-not-allowed'}`}
               >
                 Link {selectedQuestions.length} Questions
               </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6 bg-primary text-white flex justify-between">
              <h2 className="text-xl font-bold">{editingQ ? 'Update Question' : 'New Question'}</h2>
              <button onClick={() => setShowModal(false)}><span className="material-symbols-outlined">close</span></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase text-on-surface-variant mb-2">Question Text</label>
                <textarea className="w-full p-4 bg-light rounded-xl border-0 focus:ring-2 focus:ring-primary outline-none" value={formData.text} onChange={e => setFormData({...formData, text: e.target.value})} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {formData.options.map((opt, i) => (
                  <div key={i}>
                    <label className="text-[10px] font-bold">Option {String.fromCharCode(65 + i)}</label>
                    <input type="text" className="w-full p-3 bg-light rounded-lg border-0" value={opt} onChange={e => {
                      const n = [...formData.options]; n[i] = e.target.value; setFormData({...formData, options: n});
                    }} required />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold">Correct Answer</label>
                  <select className="w-full p-3 bg-light rounded-lg border-0" value={formData.correctAnswerIndex} onChange={e => setFormData({...formData, correctAnswerIndex: parseInt(e.target.value)})}>
                    {formData.options.map((opt, i) => <option key={i} value={i}>Option {String.fromCharCode(65 + i)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold">Keywords</label>
                  <input type="text" className="w-full p-3 bg-light rounded-lg border-0" value={formData.keywords} onChange={e => setFormData({...formData, keywords: e.target.value})} />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" className="px-6 py-2 font-bold" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="px-10 py-3 bg-primary text-white font-bold rounded-full shadow-lg">Deploy Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminQuestions;
