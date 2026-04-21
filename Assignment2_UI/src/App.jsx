import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Header from './components/Header';
import QuizList from './pages/QuizList';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminQuestions from './pages/AdminQuestions';
import Dashboard from './pages/Dashboard';
import TakeQuiz from './pages/TakeQuiz';

function App() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <>
      {!isLoginPage && <Header />}
      <div className={isLoginPage ? "" : "container mt-4"}>
        <Routes>
          <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />
          <Route path="/" element={isAuthenticated ? <QuizList /> : <Navigate to="/login" />} />
          <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/quiz/:quizId" element={isAuthenticated ? <TakeQuiz /> : <Navigate to="/login" />} />
          <Route 
            path="/admin" 
            element={isAuthenticated && user?.admin ? <AdminDashboard /> : <Navigate to="/" />} 
          />
          <Route 
            path="/admin/questions/:quizId" 
            element={isAuthenticated && user?.admin ? <AdminQuestions /> : <Navigate to="/" />} 
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
