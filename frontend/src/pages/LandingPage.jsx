import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, Shield, TrendingUp, CheckCircle, Clock, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Button from '../components/common/Button';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleStartDemo = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#FAF9FC] via-[#F3EEFA] to-[#EBE4F6] text-brand-900 overflow-x-hidden relative font-sans">
      
      {/* Background soft lavender glow objects */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-purple-300/20 blur-3xl -z-10" />
      <div className="absolute top-[50%] right-10 w-[500px] h-[500px] rounded-full bg-indigo-300/10 blur-3xl -z-10" />

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/25">
            <span className="font-extrabold text-lg">₹</span>
          </div>
          <span className="font-bold text-xl text-brand-900 tracking-tight">RevivePay</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-xs font-semibold text-slate-500">
          <a href="#" className="hover:text-brand-900 transition-colors">Home</a>
          <a href="#" className="hover:text-brand-900 transition-colors">Features</a>
          <a href="#" className="hover:text-brand-900 transition-colors">How It Works</a>
          <a href="#" className="hover:text-brand-900 transition-colors">About</a>
        </div>

        <div className="flex items-center space-x-4">
          <button onClick={handleStartDemo} className="text-xs font-semibold text-slate-500 hover:text-brand-900 transition-colors">
            Log in
          </button>
          <Button variant="primary" size="sm" onClick={handleStartDemo} className="font-semibold px-4 py-2 text-xs shadow-md shadow-brand-500/15">
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left marketing columns */}
        <div className="lg:col-span-5 space-y-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-100/60 border border-brand-200/50 rounded-full text-brand-700 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-Powered Revenue Recovery</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-brand-900 leading-tight font-sans tracking-tight">
              Recover Lost Revenue. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">
                Automatically.
              </span>
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              RevivePay detects failed payments, understands why they failed, 
              and recommends safe recovery actions that help businesses recover 
              lost revenue that would otherwise be lost.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="primary" size="md" onClick={handleStartDemo} icon={ArrowRight} className="font-semibold shadow-lg shadow-brand-500/20">
              Start Recovering Revenue
            </Button>
            <Button variant="secondary" size="md" onClick={handleStartDemo} className="font-semibold">
              View Live Demo
            </Button>
          </div>

          {/* Sub feature tags */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/60 text-xs">
            <div className="space-y-1">
              <div className="p-1 bg-brand-50 rounded-lg text-brand-600 w-fit">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-brand-900">AI-Powered</h4>
              <p className="text-[10px] text-slate-400">Smart recovery decisions</p>
            </div>
            <div className="space-y-1">
              <div className="p-1 bg-brand-50 rounded-lg text-brand-600 w-fit">
                <Shield className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-brand-900">Secure & Safe</h4>
              <p className="text-[10px] text-slate-400">Policy-first rules check</p>
            </div>
            <div className="space-y-1">
              <div className="p-1 bg-brand-50 rounded-lg text-brand-600 w-fit">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-brand-900">Increase Sales</h4>
              <p className="text-[10px] text-slate-400">Recover lost checkouts</p>
            </div>
          </div>
        </div>

        {/* Right dashboard mockup columns */}
        <div className="lg:col-span-7 relative">
          
          {/* Lighthouse illustration watermark on left side of mockup */}
          <div className="absolute -left-20 bottom-10 hidden xl:block w-36 h-36 opacity-30 select-none pointer-events-none">
            <svg viewBox="0 0 100 100" fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" className="w-full h-full text-brand-300">
              <path d="M45 90h10M40 90l10-70 10 70M47 20h6M50 15v5M45 20l5-8 5 8" />
              <circle cx="50" cy="27" r="2" fill="#8b5cf6" />
              <path d="M10 27h30M60 27h30" strokeDasharray="3 3" />
            </svg>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/50 shadow-2xl p-6 space-y-6 max-w-2xl mx-auto backdrop-blur-md">
            {/* Mockup Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded bg-brand-600 flex items-center justify-center text-white text-xs font-bold">₹</div>
                <span className="font-bold text-sm text-brand-900">Dashboard</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] text-slate-400">👤</div>
              </div>
            </div>

            {/* Mockup Greeting */}
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Operational Summary</p>
              <h3 className="text-lg font-extrabold text-brand-900 mt-0.5">Good morning, Merchant 👋</h3>
            </div>

            {/* Mockup Metrics Grid */}
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-1">
                <span className="text-[9px] font-semibold text-slate-400 uppercase">Risk Value</span>
                <p className="font-bold text-slate-800 text-sm">₹1,24,500</p>
                <span className="text-[8px] font-bold text-emerald-500 flex items-center">+12.5% <ArrowUpRight className="w-2 h-2 ml-0.5" /></span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-1">
                <span className="text-[9px] font-semibold text-slate-400 uppercase">Recovered</span>
                <p className="font-bold text-emerald-600 text-sm">₹72,800</p>
                <span className="text-[8px] font-bold text-emerald-500 flex items-center">+18.3% <ArrowUpRight className="w-2 h-2 ml-0.5" /></span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-1">
                <span className="text-[9px] font-semibold text-slate-400 uppercase">Rate</span>
                <p className="font-bold text-brand-600 text-sm">58.5%</p>
                <span className="text-[8px] font-bold text-emerald-500 flex items-center">+7.6% <ArrowUpRight className="w-2 h-2 ml-0.5" /></span>
              </div>
            </div>

            {/* Mockup Activity Preview */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-1">
                <h4 className="font-bold text-brand-900">AI Recovery Activities</h4>
                <span className="text-[10px] text-brand-600 font-semibold">View all</span>
              </div>
              
              <div className="space-y-2 text-[10px]">
                <div className="flex items-center justify-between p-2 bg-emerald-50/50 border border-emerald-100/50 rounded-lg text-emerald-800">
                  <span className="flex items-center font-medium"><CheckCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> Payment recovered (PAY_1023)</span>
                  <span className="font-bold">₹9,999</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-amber-50/50 border border-amber-100/50 rounded-lg text-amber-800">
                  <span className="flex items-center font-medium"><Clock className="w-3.5 h-3.5 mr-1.5 text-amber-500" /> Retry scheduled (PAY_1021)</span>
                  <span className="font-bold">₹4,999</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Ticker / Footnote Banner */}
      <footer className="w-full bg-white border-t border-slate-200/50 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <p className="font-medium">Trusted by growing fintech, SaaS, and subscription platforms worldwide.</p>
          <div className="flex flex-wrap items-center gap-6 font-bold text-slate-500 uppercase tracking-widest text-[10px]">
            <span>Acme Corp</span>
            <span>TechNova</span>
            <span>FinFlow</span>
            <span>PayNest</span>
            <span>Zentrix</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
