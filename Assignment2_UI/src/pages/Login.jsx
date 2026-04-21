import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { loginSuccess } from '../store/authSlice';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/users/login', {
        username,
        password,
      });
      
      dispatch(loginSuccess({
        token: response.data.token,
        user: response.data.user
      }));
    } catch (err) {
      setError('Login failed. Please check credentials.');
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex items-center justify-center p-6 overflow-x-hidden font-body">
      {/* Decorative Fluid Background Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute top-[60%] -right-[5%] w-[35%] h-[35%] rounded-full bg-secondary-container/10 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[25%] h-[25%] rounded-full bg-surface-container-high/40 blur-[80px]"></div>
      </div>

      {/* Main Login Canvas */}
      <main className="relative z-10 w-full max-w-[1200px] grid md:grid-cols-2 bg-surface-container-lowest rounded-xl shadow-[0_32px_80px_rgba(0,62,199,0.08)] overflow-hidden">
        {/* Branding & Visual Side (Hidden on mobile) */}
        <div className="hidden md:flex flex-col justify-between p-16 bg-surface-container-low relative overflow-hidden">
          <div className="relative z-20">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
              </div>
              <span className="text-2xl font-black text-[#0052FF] tracking-tighter">QuizMaster</span>
            </div>
            <h1 className="text-5xl font-extrabold text-on-surface leading-[1.1] tracking-tight mb-6">
              Master your <br/>knowledge with <span className="text-primary">Azure precision.</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-md leading-relaxed">
              Access the world's most advanced quiz architecture. Beautifully designed for professionals and lifelong learners.
            </p>
          </div>
          
          <div className="relative z-20 mt-auto">
            <div className="flex -space-x-4 mb-4">
              <img className="w-12 h-12 rounded-full border-4 border-surface-container-lowest object-cover" alt="User 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN-C4wSEZ1d6mRWK2Ue5UEEZAIBMd8PrhBkpoc0iRGo83vVFODpZrVtrhSPHmTkDSnrOiQpkv_atCcL3qpXaVGhExIv74bCcOJFKSjOEhLY-MWat_TJOofNj3bY1ktLVvNXC9JcJjZLHZw5qk-9u79EuQ7xTiHVnd7qh3XaOvLERZYdolv2s9h8uHVvDV4gD3q94G_5Vg1og7eHjN2x7Q_ASrbZhz1_zO4H38Q6_W6uzVzZO3N9TVaRf06RtZe866rcOXG080RCjG5"/>
              <img className="w-12 h-12 rounded-full border-4 border-surface-container-lowest object-cover" alt="User 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC7k2F2x5hOm3OswAaFNf2nilm9N23nlTjXZLrcjBahU4hoViutcrStT6KH9D-vaLOKHjfLB4yFNAcbCYZtmSX657P2_HY_laTaFfHqsu_w6cZpjIerCLM3YiMhmYx8sAc3bYmpgP0kwX6O4brI48kriH_MC_Ymr0kBTvxaNuaCqZDlsJkbhCNpYxqXVFGtKXMy7jatqCPjbsqmOrFNliTMIwzqxpqLDQzUQ1t-eOz2GcCjTdtcaBSZeAo9D6oDQ19cgCwgKQjV-yw"/>
              <img className="w-12 h-12 rounded-full border-4 border-surface-container-lowest object-cover" alt="User 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIOZ5x3YiGGIGX8QpKCOgQOKspzwPFkcOC_oN-1DAIue8z20EhIFnwBEfO4Y8YWMiN3sMJr76xx9Ryobz77sOf7MRZJxqUMVPEFSISj6PVLLwShZ7Net94XXhBBf_QyukIAyXJLk7Svcr2DoKjCGEqEMW6xhyQnc2F41azs2wSLGT7v1awA3Zfn7_jmCGZnPlEF1bDYT2JbgNssSJ0fAEcRmPjMuJUPRbJhAD4VvcfUAYgFBxmG1jfCyUtZ0U-ZTYvhaTGg1mbBdvD"/>
              <div className="w-12 h-12 rounded-full border-4 border-surface-container-lowest bg-primary-fixed flex items-center justify-center text-on-primary-fixed text-xs font-bold">+2k</div>
            </div>
            <p className="text-sm font-medium text-on-surface-variant">Joined by 2,000+ top-tier educators this month.</p>
          </div>
          
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        </div>
        
        {/* Form Side */}
        <div className="flex flex-col justify-center p-8 md:p-20 bg-surface-container-lowest">
          <div className="md:hidden flex items-center gap-2 mb-12">
            <span className="text-xl font-black text-[#0052FF] tracking-tighter">QuizMaster</span>
            <span className="text-[10px] font-bold uppercase tracking-widest bg-primary-fixed text-on-primary-fixed px-2 py-0.5 rounded-full">Azure</span>
          </div>
          
          <header className="mb-10">
            <h2 className="text-3xl font-bold text-on-surface mb-2 tracking-tight">Welcome Back</h2>
            <p className="text-on-surface-variant font-medium">Please enter your credentials to continue.</p>
            {error && (
              <div className="mt-4 p-3 bg-error-container text-on-error-container text-sm rounded-lg border border-error/10">
                {error}
              </div>
            )}
          </header>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-[0.1em] text-on-surface-variant ml-1" htmlFor="username">Username</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">person</span>
                </div>
                <input 
                  className="w-full pl-14 pr-6 py-4 bg-surface-container-highest rounded-md border-0 ring-1 ring-outline-variant/15 focus:ring-2 focus:ring-primary outline-none transition-all duration-300 text-on-surface placeholder:text-outline-variant font-medium" 
                  id="username" 
                  placeholder="Enter your username" 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold uppercase tracking-[0.1em] text-on-surface-variant" htmlFor="password">Password</label>
                <a className="text-[11px] font-bold text-primary hover:text-primary-container transition-colors tracking-tight" href="#">Forgot Password?</a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-outline group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <input 
                  className="w-full pl-14 pr-6 py-4 bg-surface-container-highest rounded-md border-0 ring-1 ring-outline-variant/15 focus:ring-2 focus:ring-primary outline-none transition-all duration-300 text-on-surface placeholder:text-outline-variant font-medium" 
                  id="password" 
                  placeholder="••••••••" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className="flex items-center gap-3 px-1 py-2">
              <input className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary transition-all" id="remember" type="checkbox"/>
              <label className="text-sm font-medium text-on-surface-variant cursor-pointer" htmlFor="remember">Keep me signed in for 30 days</label>
            </div>
            
            <button type="submit" className="w-full py-4 px-8 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-full shadow-[0_12px_24px_rgba(0,62,199,0.25)] hover:shadow-[0_16px_32px_rgba(0,62,199,0.35)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2">
              <span>Sign In</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </form>
          
          <div className="mt-10 flex items-center gap-4">
            <div className="flex-1 h-[1px] bg-outline-variant/20"></div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-outline-variant">OR CONTINUE WITH</span>
            <div className="flex-1 h-[1px] bg-outline-variant/20"></div>
          </div>
          
          <div className="mt-8 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-3 px-6 bg-surface-container-low hover:bg-surface-container-high rounded-full transition-colors duration-300">
              <img className="w-5 h-5" alt="Google logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZhri_7PBCvIXXAqczKp6IpptDmuolYgMXz1u0_hZ2sd4EVgplKYVDCgQGNiddrPN7TlcJ2eFt6AbdVkhqWQZmQPkvbAAat39sZE8mkx-cf4VLI4G_QEGVo3IKgGh1w_oqStmt-C2N9sJmExD4OGj9bK8P6z4DOeKC8bhBZs-3lvHLRxyOKWvw7jUqDKAy6_Utvmn853gvPeHnGQ88vce2v40638kffsaEzQFSp8betXatDAm5Ts7rJkLM1n0JEuxvT1LPPKfKcypq"/>
              <span className="text-sm font-bold text-on-surface">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-3 px-6 bg-surface-container-low hover:bg-surface-container-high rounded-full transition-colors duration-300">
              <span className="material-symbols-outlined text-on-surface" style={{ fontVariationSettings: "'FILL' 1" }}>brand_awareness</span>
              <span className="text-sm font-bold text-on-surface">Azure ID</span>
            </button>
          </div>
          
          <footer className="mt-12 text-center">
            <p className="text-sm font-medium text-on-surface-variant">
              Don't have an account yet? 
              <a className="text-primary font-bold hover:underline decoration-2 underline-offset-4 transition-all ml-1" href="#">Create Account</a>
            </p>
          </footer>
        </div>
      </main>

      {/* Floating Badge (Asymmetric Detail) */}
      <div className="fixed bottom-8 right-8 z-30 hidden lg:block">
        <div className="glass-effect p-4 rounded-lg flex items-center gap-4 shadow-xl border border-white/20">
          <div className="w-10 h-10 bg-tertiary-container rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
          </div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-tertiary">Current Event</div>
            <div className="text-sm font-bold text-on-surface">Azure Global Hackathon 2024</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
