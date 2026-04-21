import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

function Header() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-8 py-3 max-w-7xl mx-auto rounded-full mt-4 mx-4 bg-white/70 backdrop-blur-2xl shadow-[0_12px_32px_rgba(0,62,199,0.06)] font-body border border-white/20">
      <Link to="/" className="text-2xl font-extrabold tracking-tighter text-slate-900 flex items-center gap-2">
        <div className="w-8 h-8 bg-primary-container rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
        </div>
        QuizMaster
      </Link>
      
      {/* Desktop Nav Links */}
      <div className="hidden md:flex items-center gap-8">
        <Link 
            className="text-sm font-bold tracking-tight text-slate-500 hover:text-primary transition-all duration-300" 
            to="/"
        >
            Explore Quizzes
        </Link>
        {isAuthenticated && user?.admin && (
            <Link 
                className="text-sm font-bold tracking-tight text-slate-500 hover:text-primary transition-all duration-300" 
                to="/dashboard"
            >
                Dashboard
            </Link>
        )}
        {isAuthenticated && user?.admin && (
            <Link 
                className="text-sm font-bold tracking-tight text-slate-500 hover:text-primary transition-all duration-300" 
                to="/admin"
            >
                Admin Panel
            </Link>
        )}
      </div>

      <div className="flex items-center gap-4">
        {isAuthenticated ? (
            <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-slate-900 leading-none">{user?.username}</span>
                    {user?.admin && <span className="text-[10px] font-black uppercase tracking-widest text-primary">System Admin</span>}
                </div>
                <button 
                  onClick={() => dispatch(logout())}
                  className="p-2 text-slate-500 hover:text-red-500 transition-colors transform transition-transform duration-200 active:scale-95"
                  title="Logout"
                >
                    <span className="material-symbols-outlined">logout</span>
                </button>
            </div>
        ) : (
            <Link to="/login" className="bg-primary text-white px-6 py-2 rounded-full font-bold text-sm hover:translate-y-[-2px] transition-all duration-300 flex items-center gap-2 shadow-lg shadow-primary/20">
                Sign In
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
        )}
      </div>
    </nav>
  );
}

export default Header;
