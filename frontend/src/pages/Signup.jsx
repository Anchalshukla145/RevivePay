import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';
import Button from '../components/common/Button';

const Signup = () => {
  const navigate = useNavigate();
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!businessName || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    setLoading(true);
    setError('');

    // Simulate signup registration
    setTimeout(() => {
      localStorage.setItem('revivepay_auth', JSON.stringify({
        username: email.split('@')[0],
        email: email,
        businessName: businessName
      }));
      setLoading(false);
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#FAF9FC] via-[#F3EEFA] to-[#EBE4F6] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      
      {/* Background glow elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-purple-300/20 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-300/20 blur-3xl" />

      {/* Card */}
      <div className="w-full max-w-4xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/80 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side: Signup Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-brand-500/20">
                ₹
              </div>
              <span className="font-extrabold text-lg text-brand-900">RevivePay</span>
            </div>
            <h2 className="text-xl font-extrabold text-brand-900 tracking-tight">Create your account</h2>
            <p className="text-xs text-slate-400">Start recovering lost checkouts in under two minutes.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-700">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl font-medium">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label className="font-semibold text-brand-900">Business / Company Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Acme Corp"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-white/80 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-brand-900">Work Email</label>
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
              <label className="font-semibold text-brand-900">Choose Password</label>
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
              {loading ? 'Creating account...' : 'Create Free Account'}
            </Button>
          </form>

          <p className="text-[11px] text-center text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-600 hover:underline font-semibold">
              Log in
            </Link>
          </p>
        </div>

        {/* Right Side: Mock visuals and illustrations */}
        <div className="bg-gradient-to-br from-brand-600 to-indigo-700 p-12 text-white flex flex-col justify-between relative overflow-hidden hidden md:flex">
          
          <div className="absolute top-10 right-10 w-44 h-44 rounded-full bg-white/5 blur-xl animate-pulse" />

          {/* Floating Card Illustration */}
          <div className="my-auto flex justify-center items-center relative">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-2xl max-w-xs space-y-3 animate-bounce" style={{ animationDuration: '3.5s' }}>
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-purple-400/20 text-purple-300 rounded-lg">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold">Recovered Revenue</h4>
                  <p className="text-[9px] text-white/60">+₹18.3% increase this week</p>
                </div>
              </div>

              <div className="flex items-baseline space-x-1">
                <span className="text-xl font-extrabold text-white">₹72,800</span>
                <span className="text-[8px] text-emerald-300 font-bold">recovered</span>
              </div>
            </div>

            <Sparkles className="w-8 h-8 text-brand-200 absolute -bottom-6 -right-2 animate-pulse" />
          </div>

          <div className="space-y-2 mt-auto">
            <h3 className="text-lg font-bold font-sans">Policy-First Governance</h3>
            <p className="text-[10px] text-white/70 leading-relaxed">
              Every recovered transaction is audited and validated against strict compliance guidelines and local safety parameters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
