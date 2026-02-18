import React, { useEffect, useRef, useState } from "react";
import {
  Brain,
  Shield,
  Activity,
  AlertTriangle,
  ArrowRight,
  Smartphone,
  LayoutDashboard,
  MessageSquare,
  Zap,
  Users,
  TrendingUp,
  Lock,
  ChevronDown,
  Star,
  CheckCircle,
  BarChart3,
  Bell,
  HeartPulse,
  Bot,
} from "lucide-react";
import { useAuth, useClerk } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

/* ─────────────────────────────────────────────
   Animated floating particle background
───────────────────────────────────────────── */
const ParticleField = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139,92,246,${p.opacity})`;
        ctx.fill();
      });
      // draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

/* ─────────────────────────────────────────────
   Animated counter
───────────────────────────────────────────── */
const Counter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(start));
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
};

/* ─────────────────────────────────────────────
   Phone Mockup SVG
───────────────────────────────────────────── */
const PhoneMockup = () => (
  <div className="relative w-[260px] md:w-[300px] mx-auto">
    {/* Glow behind phone */}
    <div className="absolute inset-0 bg-violet-600/30 blur-[60px] rounded-full scale-110" />
    <svg viewBox="0 0 300 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative w-full drop-shadow-2xl">
      {/* Phone body */}
      <rect x="10" y="10" width="280" height="580" rx="40" fill="#0f172a" stroke="#334155" strokeWidth="2" />
      <rect x="10" y="10" width="280" height="580" rx="40" fill="url(#phoneGrad)" opacity="0.3" />
      {/* Screen */}
      <rect x="22" y="22" width="256" height="556" rx="32" fill="#0f172a" />
      {/* Status bar */}
      <rect x="22" y="22" width="256" height="40" rx="32" fill="#1e293b" />
      <circle cx="150" cy="42" r="8" fill="#0f172a" />
      {/* App header */}
      <rect x="22" y="62" width="256" height="60" fill="#1e293b" />
      <circle cx="52" cy="92" r="14" fill="#7c3aed" />
      <text x="72" y="88" fill="white" fontSize="11" fontWeight="bold">Reflect</text>
      <text x="72" y="102" fill="#94a3b8" fontSize="9">Good morning, Alex 👋</text>
      {/* Mood card */}
      <rect x="30" y="132" width="240" height="80" rx="16" fill="#1e293b" />
      <text x="46" y="155" fill="#94a3b8" fontSize="9">Today's Mood</text>
      <text x="46" y="175" fill="white" fontSize="22" fontWeight="bold">😊</text>
      <text x="80" y="175" fill="#a78bfa" fontSize="13" fontWeight="bold">Calm</text>
      <rect x="46" y="185" width="120" height="6" rx="3" fill="#334155" />
      <rect x="46" y="185" width="80" height="6" rx="3" fill="#7c3aed" />
      {/* Risk score */}
      <rect x="30" y="224" width="112" height="80" rx="16" fill="#1e293b" />
      <text x="46" y="248" fill="#94a3b8" fontSize="8">Risk Score</text>
      <text x="46" y="272" fill="#22c55e" fontSize="24" fontWeight="bold">24</text>
      <text x="46" y="288" fill="#22c55e" fontSize="8">● Low Risk</text>
      {/* AI insight */}
      <rect x="154" y="224" width="116" height="80" rx="16" fill="#1e293b" />
      <text x="166" y="248" fill="#94a3b8" fontSize="8">AI Insight</text>
      <text x="166" y="268" fill="white" fontSize="8">Sleep pattern</text>
      <text x="166" y="280" fill="white" fontSize="8">improved 12%</text>
      <text x="166" y="296" fill="#a78bfa" fontSize="8">↑ Great week!</text>
      {/* Chat bubble */}
      <rect x="30" y="316" width="240" height="120" rx="16" fill="#1e293b" />
      <text x="46" y="338" fill="#94a3b8" fontSize="8">AI Companion</text>
      <rect x="46" y="348" width="160" height="28" rx="10" fill="#7c3aed" />
      <text x="58" y="366" fill="white" fontSize="8">How are you feeling today?</text>
      <rect x="80" y="386" width="160" height="28" rx="10" fill="#334155" />
      <text x="92" y="404" fill="white" fontSize="8">I'm feeling much better 😊</text>
      {/* Bottom nav */}
      <rect x="22" y="540" width="256" height="38" rx="0" fill="#1e293b" />
      <rect x="22" y="540" width="256" height="38" rx="0" fill="#1e293b" />
      <text x="55" y="564" fill="#7c3aed" fontSize="18">🏠</text>
      <text x="110" y="564" fill="#475569" fontSize="18">📊</text>
      <text x="165" y="564" fill="#475569" fontSize="18">💬</text>
      <text x="220" y="564" fill="#475569" fontSize="18">👤</text>
      <defs>
        <linearGradient id="phoneGrad" x1="0" y1="0" x2="300" y2="600" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7c3aed" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

/* ─────────────────────────────────────────────
   Dashboard Mockup
───────────────────────────────────────────── */
const DashboardMockup = () => (
  <div className="relative w-full max-w-lg mx-auto">
    <div className="absolute inset-0 bg-blue-600/20 blur-[60px] rounded-2xl" />
    <div className="relative bg-slate-900/90 border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/80 border-b border-slate-700/50">
        <div className="w-3 h-3 rounded-full bg-rose-500" />
        <div className="w-3 h-3 rounded-full bg-amber-500" />
        <div className="w-3 h-3 rounded-full bg-emerald-500" />
        <span className="ml-3 text-xs text-slate-400 font-mono">reflect-admin.dashboard</span>
      </div>
      <div className="p-4 space-y-3">
        {/* Stat row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Active Users", val: "1,284", color: "text-blue-400", icon: "👥" },
            { label: "Risk Alerts", val: "7", color: "text-rose-400", icon: "⚠️" },
            { label: "Avg Score", val: "34", color: "text-emerald-400", icon: "📊" },
          ].map((s) => (
            <div key={s.label} className="bg-slate-800/60 rounded-xl p-2 border border-slate-700/40">
              <div className="text-lg">{s.icon}</div>
              <div className={`text-sm font-bold ${s.color}`}>{s.val}</div>
              <div className="text-[9px] text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
        {/* Chart bars */}
        <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/40">
          <div className="text-[10px] text-slate-400 mb-2">Risk Trend — Last 7 Days</div>
          <div className="flex items-end gap-1 h-16">
            {[40, 65, 45, 80, 55, 70, 35].map((h, i) => (
              <div key={i} className="flex-1 rounded-t" style={{
                height: `${h}%`,
                background: h > 70 ? 'linear-gradient(to top, #ef4444, #f97316)' : 'linear-gradient(to top, #7c3aed, #2563eb)'
              }} />
            ))}
          </div>
          <div className="flex justify-between text-[8px] text-slate-600 mt-1">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i}>{d}</span>)}
          </div>
        </div>
        {/* Alert rows */}
        <div className="space-y-1.5">
          {[
            { name: "Arjun M.", score: 91, level: "Critical", color: "bg-rose-500" },
            { name: "Priya S.", score: 78, level: "High", color: "bg-amber-500" },
            { name: "Rohan K.", score: 45, level: "Medium", color: "bg-blue-500" },
          ].map((u) => (
            <div key={u.name} className="flex items-center justify-between bg-slate-800/60 rounded-lg px-3 py-1.5 border border-slate-700/40">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${u.color} animate-pulse`} />
                <span className="text-xs text-slate-300">{u.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">{u.score}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full text-white ${u.color}`}>{u.level}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   Main Landing Component
───────────────────────────────────────────── */
const Landing = () => {
  const navigate = useNavigate();
  const { isSignedIn } = useAuth();
  const { openSignIn } = useClerk();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSignIn = () => {
    if (isSignedIn) navigate("/app/admin-dashboard");
    else openSignIn();
  };

  const handleAdminLogin = () => {
    if (isSignedIn) navigate("/app/admin-dashboard");
    else openSignIn();
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white font-sans overflow-x-hidden">

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/50 shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/30">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">MindGuard</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Features', 'How It Works', 'Architecture', 'About'].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSignIn}
              className="text-sm text-slate-300 hover:text-white transition-colors font-medium px-4 py-2 rounded-lg hover:bg-white/5"
            >
              Sign In
            </button>
            <button
              onClick={handleAdminLogin}
              className="text-sm font-semibold bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white px-5 py-2 rounded-xl transition-all shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 hover:scale-105 active:scale-95"
            >
              {isSignedIn ? "Admin Dashboard →" : "Admin Login →"}
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Particle canvas */}
        <div className="absolute inset-0">
          <ParticleField />
        </div>

        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Text */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                </span>
                🏆 Hackathon 2026 · AI-Powered Mental Health Platform
              </div>

              <div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
                  <span className="text-white">Early</span>{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400">
                    Intervention.
                  </span>
                  <br />
                  <span className="text-white">Real</span>{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
                    Impact.
                  </span>
                </h1>
                <p className="mt-6 text-lg md:text-xl text-slate-400 leading-relaxed max-w-lg">
                  An <span className="text-violet-300 font-semibold">AI-powered mental health monitoring</span> platform —
                  a smartphone app for individuals and a real-time admin dashboard for mental health professionals.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <a href="#how-it-works"
                  className="group flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-105 active:scale-95 text-base">
                  Explore the Platform
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <button
                  onClick={handleSignIn}
                  className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold px-8 py-4 rounded-2xl transition-all text-base backdrop-blur-sm"
                >
                  <Smartphone className="w-5 h-5 text-violet-400" />
                  Get Started
                </button>
              </div>

              {/* Stats row */}
              <div className="flex flex-wrap gap-8 pt-4">
                {[
                  { val: 98, suffix: "%", label: "Detection Accuracy" },
                  { val: 5, suffix: "s", label: "Alert Response" },
                  { val: 10, suffix: "K+", label: "Lives Supported" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-black text-white">
                      <Counter target={s.val} suffix={s.suffix} />
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Phone mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Floating badges around phone */}
                <div className="absolute -top-4 -left-8 z-20 bg-slate-900/90 border border-violet-500/30 rounded-2xl px-3 py-2 flex items-center gap-2 shadow-xl backdrop-blur-sm animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="w-6 h-6 bg-rose-500/20 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">Risk Alert</div>
                    <div className="text-xs font-bold text-rose-400">Intervention Triggered</div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-8 z-20 bg-slate-900/90 border border-emerald-500/30 rounded-2xl px-3 py-2 flex items-center gap-2 shadow-xl backdrop-blur-sm animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                    <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">AI Shield</div>
                    <div className="text-xs font-bold text-emerald-400">Active & Monitoring</div>
                  </div>
                </div>

                <PhoneMockup />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 animate-bounce">
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <section className="relative py-12 border-y border-slate-800/50 bg-slate-950/50 backdrop-blur-sm overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/5 via-transparent to-blue-900/5" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, val: "10K+", label: "Users Supported", color: "text-violet-400" },
              { icon: Activity, val: "98%", label: "AI Accuracy", color: "text-blue-400" },
              { icon: Bell, val: "<5s", label: "Crisis Response", color: "text-cyan-400" },
              { icon: HeartPulse, val: "24/7", label: "Real-time Monitoring", color: "text-emerald-400" },
            ].map(({ icon: Icon, val, label, color }) => (
              <div key={label} className="text-center group">
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 mb-3 group-hover:scale-110 transition-transform ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className={`text-3xl font-black ${color}`}>{val}</div>
                <div className="text-sm text-slate-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="relative py-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-900/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-6">
              <Zap className="w-4 h-4" /> How It Works
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Two Powerful{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
                Interfaces
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Reflect bridges individuals and mental health professionals through intelligent AI — a mobile app for users, a command center for admins.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Steps */}
            <div className="space-y-6">
              {[
                {
                  step: "01",
                  icon: Smartphone,
                  title: "User Logs In & Checks In",
                  desc: "Individuals log moods, chat with the AI companion, and complete daily wellness check-ins on their phone — anonymously and safely.",
                  color: "from-violet-600 to-purple-600",
                  glow: "shadow-violet-500/20",
                },
                {
                  step: "02",
                  icon: Bot,
                  title: "AI Risk Engine Analyzes",
                  desc: "Our multi-agent AI system processes behavioral patterns, sentiment, and engagement data to compute a real-time mental health risk score.",
                  color: "from-blue-600 to-cyan-600",
                  glow: "shadow-blue-500/20",
                },
                {
                  step: "03",
                  icon: LayoutDashboard,
                  title: "Professionals Are Alerted",
                  desc: "Mental health professionals receive instant alerts on the admin dashboard with detailed insights, risk trends, and escalation recommendations.",
                  color: "from-emerald-600 to-teal-600",
                  glow: "shadow-emerald-500/20",
                },
              ].map(({ step, icon: Icon, title, desc, color, glow }) => (
                <div key={step} className="group flex gap-5 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10 transition-all duration-300">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg ${glow} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 font-mono mb-1">STEP {step}</div>
                    <h3 className="text-white font-bold text-lg mb-1">{title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Dashboard mockup */}
            <DashboardMockup />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="relative py-28 bg-slate-950/50">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-6">
              <Star className="w-4 h-4" /> Key Features
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Built for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
                Real Impact
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Every feature is designed to support individuals and empower mental health professionals with actionable intelligence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Bot,
                title: "Multi-Agent AI System",
                desc: "Specialized AI agents monitor mood, behavior, and engagement patterns simultaneously for comprehensive risk assessment.",
                color: "from-violet-600 to-purple-600",
                tag: "Core AI",
              },
              {
                icon: Activity,
                title: "Real-time Risk Scoring",
                desc: "Dynamic risk scores updated continuously using behavioral heuristics, NLP sentiment analysis, and historical patterns.",
                color: "from-blue-600 to-cyan-600",
                tag: "Analytics",
              },
              {
                icon: MessageSquare,
                title: "Anonymous Safe Spaces",
                desc: "Users can express themselves freely through AI-moderated anonymous channels without fear of judgment or stigma.",
                color: "from-emerald-600 to-teal-600",
                tag: "Privacy",
              },
              {
                icon: AlertTriangle,
                title: "Crisis Escalation System",
                desc: "Automated escalation protocols instantly notify mental health professionals when a user crosses critical risk thresholds.",
                color: "from-rose-600 to-orange-600",
                tag: "Safety",
              },
              {
                icon: BarChart3,
                title: "Admin Analytics Dashboard",
                desc: "Comprehensive visualizations of risk trends, population health metrics, and intervention effectiveness.",
                color: "from-amber-600 to-yellow-600",
                tag: "Dashboard",
              },
              {
                icon: Lock,
                title: "Privacy-First Architecture",
                desc: "End-to-end encryption, anonymized data processing, and HIPAA-aligned data handling for complete student privacy.",
                color: "from-slate-600 to-slate-500",
                tag: "Security",
              },
            ].map(({ icon: Icon, title, desc, color, tag }) => (
              <div key={title}
                className="group relative p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                {/* Glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`} />

                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 bg-white/5 border border-white/10 px-2 py-1 rounded-full uppercase tracking-wider">
                      {tag}
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARCHITECTURE ── */}
      <section id="architecture" className="relative py-28 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-900/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm font-medium mb-6">
              <TrendingUp className="w-4 h-4" /> System Architecture
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Intelligent by{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Design
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Three interconnected layers working in harmony to deliver proactive mental health support.
            </p>
          </div>

          {/* Architecture diagram */}
          <div className="relative">
            {/* Connection lines (decorative) */}
            <div className="hidden lg:block absolute top-1/2 left-[33%] right-[33%] h-0.5 bg-gradient-to-r from-violet-500/50 via-blue-500/50 to-emerald-500/50 -translate-y-1/2" />

            <div className="grid lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Smartphone,
                  title: "Mobile App",
                  subtitle: "User Interface",
                  items: ["Mood & journal tracking", "AI companion chat", "Anonymous safe spaces", "Daily wellness check-ins"],
                  color: "from-violet-600 to-purple-600",
                  borderColor: "border-violet-500/30",
                  glowColor: "shadow-violet-500/20",
                },
                {
                  icon: Brain,
                  title: "AI Risk Engine",
                  subtitle: "Intelligence Layer",
                  items: ["Multi-agent orchestration", "NLP sentiment analysis", "Behavioral pattern mining", "Real-time scoring"],
                  color: "from-blue-600 to-cyan-600",
                  borderColor: "border-blue-500/30",
                  glowColor: "shadow-blue-500/20",
                  featured: true,
                },
                {
                  icon: LayoutDashboard,
                  title: "Admin Dashboard",
                  subtitle: "Professional Command Center",
                  items: ["Real-time risk monitoring", "Crisis escalation alerts", "User population analytics", "Intervention outcome tracking"],
                  color: "from-emerald-600 to-teal-600",
                  borderColor: "border-emerald-500/30",
                  glowColor: "shadow-emerald-500/20",
                },
              ].map(({ icon: Icon, title, subtitle, items, color, borderColor, glowColor, featured }) => (
                <div key={title}
                  className={`relative p-8 rounded-3xl border ${borderColor} bg-white/[0.03] ${featured ? 'ring-1 ring-blue-500/30 shadow-2xl ' + glowColor : ''} transition-all hover:-translate-y-2 duration-300`}>
                  {featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                      Core Intelligence
                    </div>
                  )}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-xl ${glowColor} mb-6`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-white font-black text-xl mb-1">{title}</h3>
                  <p className="text-slate-500 text-sm mb-5">{subtitle}</p>
                  <ul className="space-y-2.5">
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-400">
                        <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-slate-950 to-blue-900/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/10 rounded-full blur-[100px]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-8">
            🚀 Ready to make an impact?
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Support People.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">
              Empower Professionals.
            </span>
          </h2>
          <p className="text-slate-400 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Join the next generation of proactive mental health care. Reflect is built for organizations and individuals who care.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={handleAdminLogin}
              className="group flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-bold px-10 py-4 rounded-2xl transition-all shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 active:scale-95 text-lg">
              Access Admin Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={handleSignIn}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold px-10 py-4 rounded-2xl transition-all text-lg backdrop-blur-sm"
            >
              <Smartphone className="w-5 h-5 text-violet-400" />
              Try the App
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-slate-800/50 py-10 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-blue-600 rounded-xl flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">MindGuard</span>
            <span className="text-slate-600 text-sm ml-2">· AI Mental Health Platform</span>
          </div>
          <div className="text-slate-600 text-sm text-center">
            Built with ❤️ for Hackathon 2026 · Proactive mental health care through intelligent AI
          </div>
          <div className="flex items-center gap-4 text-slate-600 text-sm">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Security</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
