import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import Button from '../components/common/Button';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    setLoading(true);
    setError('');

    // Simulate login verification
    setTimeout(() => {
      localStorage.setItem('revivepay_auth', JSON.stringify({
        username: email.split('@')[0],
        email: email,
        businessName: 'RevivePay Merchant'
      }));
      setLoading(false);
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#FAF9FC] via-[#F3EEFA] to-[#EBE4F6] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      
      {/* Background visual shapes */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-purple-300/20 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-300/20 blur-3xl" />

      {/* Main card */}
      <div className="w-full max-w-4xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/80 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side: Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-brand-500/20">
                ₹
              </div>
              <span className="font-extrabold text-lg text-brand-900">RevivePay</span>
            </div>
            <h2 className="text-xl font-extrabold text-brand-900 tracking-tight">Welcome back</h2>
            <p className="text-xs text-slate-400">Access your automated recovery dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-700">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl font-medium">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label className="font-semibold text-brand-900">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white/80 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-brand-900 flex justify-between items-center">
                <span>Password</span>
                <span className="text-[10px] text-brand-600 hover:underline cursor-not-allowed">Forgot?</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white/80 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              icon={loading ? null : ArrowRight}
              className="w-full font-semibold shadow-md shadow-brand-500/15 py-3"
            >
              {loading ? 'Logging in...' : 'Sign In'}
            </Button>
          </form>

          <p className="text-[11px] text-center text-slate-400">
            Don't have an account?{' '}
            <Link to="/signup" className="text-brand-600 hover:underline font-semibold">
              Create an account
            </Link>
          </p>
        </div>

        {/* Right Side: Visual mock and floating visual details */}
        <div className="bg-gradient-to-br from-brand-600 to-indigo-700 p-12 text-white flex flex-col justify-between relative overflow-hidden hidden md:flex">
          
          {/* Floating graphic shape */}
          <div className="absolute top-10 right-10 w-44 h-44 rounded-full bg-white/5 blur-xl animate-pulse" />

          {/* Floating Image Mockup using CSS illustrations */}
          <div className="my-auto flex justify-center items-center relative">
            
            {/* Main Floating Card Illustration */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-2xl max-w-xs space-y-4 animate-bounce duration-1000" style={{ animationDuration: '3s' }}>
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-emerald-400/20 text-emerald-300 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold">Safety Engine Active</h4>
                  <p className="text-[9px] text-white/60">Real-time gateway overrides enabled</p>
                </div>
              </div>

              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 w-3/4 rounded-full" />
              </div>
              
              <p className="text-[9px] text-white/50 text-right font-mono">Policy v3.44 settled</p>
            </div>
            
            {/* Sparkles visual */}
            <Sparkles className="w-8 h-8 text-brand-200 absolute -top-8 -left-2 animate-pulse" />
          </div>

          {/* Description */}
          <div className="space-y-2 mt-auto">
            <h3 className="text-lg font-bold font-sans">AI Recovery Analytics</h3>
            <p className="text-[10px] text-white/70 leading-relaxed">
              Ensure failed customer checkouts settle seamlessly using our secure policy thresholds and transaction retry system.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
