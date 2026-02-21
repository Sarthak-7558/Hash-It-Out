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
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else setCount(Math.floor(start));
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

/* ─────────────────────────────────────────────
   Phone Mockup SVG
───────────────────────────────────────────── */
const PhoneMockup = () => (
  <div className="relative w-[260px] md:w-[300px] mx-auto">
    {/* Clean shadow behind phone */}
    <div className="absolute inset-0 bg-blue-500/10 blur-[60px] rounded-full scale-110" />
    <svg
      viewBox="0 0 300 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="relative w-full drop-shadow-xl"
    >
      {/* Phone body */}
      <rect
        x="10"
        y="10"
        width="280"
        height="580"
        rx="40"
        fill="#0f172a"
        stroke="#334155"
        strokeWidth="2"
      />
      {/* Screen */}
      <rect x="22" y="22" width="256" height="556" rx="32" fill="#FBFDFF" />
      {/* Status bar */}
      <rect x="22" y="22" width="256" height="40" rx="32" fill="#F1F5F9" />
      <circle cx="150" cy="42" r="8" fill="#0f172a" />
      {/* App header */}
      <rect x="22" y="62" width="256" height="60" fill="#FFFFFF" />
      <circle cx="52" cy="92" r="14" fill="#2563EB" />
      <text x="72" y="88" fill="#0F172A" fontSize="11" fontWeight="bold">
        Reflect
      </text>
      <text x="72" y="102" fill="#64748B" fontSize="9">
        Proactive Health ✓
      </text>
      {/* Mood card */}
      <rect
        x="30"
        y="132"
        width="240"
        height="80"
        rx="16"
        fill="#F8FAFC"
        stroke="#E2E8F0"
        strokeWidth="1"
      />
      <text x="46" y="155" fill="#64748B" fontSize="9">
        System Status
      </text>
      <text x="46" y="175" fill="#0F172A" fontSize="22" fontWeight="bold">
        🛡️
      </text>
      <text x="80" y="175" fill="#2563EB" fontSize="13" fontWeight="bold">
        Protected
      </text>
      {/* Risk score */}
      <rect
        x="30"
        y="224"
        width="112"
        height="80"
        rx="16"
        fill="#F8FAFC"
        stroke="#E2E8F0"
      />
      <text x="46" y="248" fill="#64748B" fontSize="8">
        Current Score
      </text>
      <text x="46" y="272" fill="#2563EB" fontSize="24" fontWeight="bold">
        12
      </text>
      {/* AI insight */}
      <rect
        x="154"
        y="224"
        width="116"
        height="80"
        rx="16"
        fill="#F8FAFC"
        stroke="#E2E8F0"
      />
      <text x="166" y="248" fill="#64748B" fontSize="8">
        AI Insight
      </text>
      <text x="166" y="268" fill="#0F172A" fontSize="8">
        Wellness
      </text>
      <text x="166" y="280" fill="#0F172A" fontSize="8">
        stable +4%
      </text>
      {/* Chat bubble */}
      <rect
        x="30"
        y="316"
        width="240"
        height="120"
        rx="16"
        fill="#F8FAFC"
        stroke="#E2E8F0"
      />
      <text x="46" y="338" fill="#64748B" fontSize="8">
        AI Companion
      </text>
      <rect x="46" y="348" width="160" height="28" rx="10" fill="#2563EB" />
      <text x="58" y="366" fill="white" fontSize="8">
        Let's check your mood today.
      </text>
      {/* Bottom nav */}
      <rect x="22" y="540" width="256" height="38" rx="0" fill="#F1F5F9" />
      <text x="55" y="564" fill="#2563EB" fontSize="18">
        🏠
      </text>
      <text x="110" y="564" fill="#94A3B8" fontSize="18">
        📊
      </text>
      <text x="165" y="564" fill="#94A3B8" fontSize="18">
        💬
      </text>
      <text x="220" y="564" fill="#94A3B8" fontSize="18">
        👤
      </text>
    </svg>
  </div>
);

/* ─────────────────────────────────────────────
   Dashboard Mockup
───────────────────────────────────────────── */
const DashboardMockup = () => (
  <div className="relative w-full max-w-lg mx-auto">
    <div className="absolute inset-0 bg-blue-100/50 blur-[60px] rounded-2xl" />
    <div className="relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border-b border-slate-200">
        <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
        <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
        <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
        <span className="ml-3 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          MindFlow Admin Dashboard
        </span>
      </div>
      <div className="p-4 space-y-4">
        {/* Stat row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              label: "Active",
              val: "1,284",
              color: "text-blue-600",
              icon: "👥",
            },
            { label: "Critical", val: "7", color: "text-rose-500", icon: "⚠️" },
            {
              label: "Health",
              val: "84%",
              color: "text-emerald-500",
              icon: "📈",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-slate-50/50 rounded-xl p-3 border border-slate-100"
            >
              <div className={`text-sm font-black ${s.color}`}>{s.val}</div>
              <div className="text-[9px] text-slate-400 font-bold uppercase leading-tight">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        {/* Chart mockup */}
        <div className="bg-slate-50/50 rounded-xl p-4 border border-slate-100">
          <div className="text-[9px] font-bold text-slate-400 mb-3 uppercase tracking-widest">
            Risk Index Trend
          </div>
          <div className="flex items-end gap-1.5 h-16">
            {[40, 65, 45, 80, 55, 70, 35].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-lg transition-all"
                style={{
                  height: `${h}%`,
                  background: h > 70 ? "#EF4444" : "#2563EB",
                }}
              />
            ))}
          </div>
        </div>
        {/* Recent Alerts */}
        <div className="space-y-2">
          {[
            {
              name: "Clinical Case #092",
              time: "2m ago",
              color: "bg-rose-500",
            },
            {
              name: "System Analytics Stable",
              time: "5m ago",
              color: "bg-emerald-500",
            },
          ].map((u) => (
            <div
              key={u.name}
              className="flex items-center justify-between bg-white rounded-xl px-4 py-2 border border-slate-100 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${u.color}`} />
                <span className="text-xs font-bold text-slate-700">
                  {u.name}
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-400">
                {u.time}
              </span>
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
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans overflow-x-hidden">
      {/* ── NAVBAR ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/10">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-slate-900 font-extrabold text-xl tracking-tight">
              MindFlow
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Features", "How It Works", "Architecture", "About"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                  className="text-sm text-slate-500 hover:text-blue-600 transition-colors font-semibold"
                >
                  {item}
                </a>
              ),
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSignIn}
              className="text-sm text-slate-600 hover:text-slate-900 transition-colors font-semibold px-4 py-2 rounded-lg hover:bg-slate-100"
            >
              Sign In
            </button>
            <button
              onClick={handleAdminLogin}
              className="text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/20 hover:scale-105 active:scale-95"
            >
              {isSignedIn ? "Admin Dashboard" : "Admin Login"}
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background elements - subtle only */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-slate-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                </span>
                Reflect Platform · AI-Powered Mental Health Dashboard
              </div>

              <div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-slate-900">
                  Early <span className="text-blue-600">Intervention.</span>
                  <br />
                  Real <span className="text-blue-600">Impact.</span>
                </h1>
                <p className="mt-6 text-lg md:text-xl text-slate-500 leading-relaxed max-w-lg font-medium">
                  Reflect is a{" "}
                  <span className="text-blue-600 font-bold">
                    clinical-grade mental health monitoring
                  </span>{" "}
                  ecosystem — empowering individuals and professionals with
                  real-time proactive insights.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#how-it-works"
                  className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-blue-500/10 hover:scale-105 active:scale-95 text-base"
                >
                  Explore Platform
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <button
                  onClick={handleSignIn}
                  className="flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold px-8 py-4 rounded-2xl transition-all text-base shadow-sm"
                >
                  <Smartphone className="w-5 h-5 text-blue-600" />
                  Try User App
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
                    <div className="text-2xl font-black text-slate-900 font-mono tracking-tighter">
                      <Counter target={s.val} suffix={s.suffix} />
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Phone mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Floating badges around phone */}
                <div
                  className="absolute -top-4 -left-8 z-20 bg-slate-900/90 border border-violet-500/30 rounded-2xl px-3 py-2 flex items-center gap-2 shadow-xl backdrop-blur-sm animate-bounce"
                  style={{ animationDuration: "3s" }}
                >
                  <div className="w-6 h-6 bg-rose-500/20 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">Risk Alert</div>
                    <div className="text-xs font-bold text-rose-400">
                      Intervention Triggered
                    </div>
                  </div>
                </div>

                <div
                  className="absolute -bottom-4 -right-8 z-20 bg-slate-900/90 border border-emerald-500/30 rounded-2xl px-3 py-2 flex items-center gap-2 shadow-xl backdrop-blur-sm animate-bounce"
                  style={{ animationDuration: "4s", animationDelay: "1s" }}
                >
                  <div className="w-6 h-6 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                    <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">AI Shield</div>
                    <div className="text-xs font-bold text-emerald-400">
                      Active & Monitoring
                    </div>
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
      <section className="relative py-12 border-y border-slate-100 bg-white/50 backdrop-blur-sm overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                val: "10K+",
                label: "Users Supported",
                color: "text-blue-600",
              },
              {
                icon: Activity,
                val: "98%",
                label: "AI Accuracy",
                color: "text-blue-500",
              },
              {
                icon: Bell,
                val: "<5s",
                label: "Crisis Response",
                color: "text-blue-400",
              },
              {
                icon: HeartPulse,
                val: "24/7",
                label: "Real-time Monitoring",
                color: "text-blue-600",
              },
            ].map(({ icon: Icon, val, label, color }) => (
              <div key={label} className="text-center group">
                <div
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 mb-3 group-hover:scale-110 transition-transform ${color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className={`text-3xl font-black ${color}`}>{val}</div>
                <div className="text-sm text-slate-500 mt-1 font-semibold">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="how-it-works"
        className="relative py-28 overflow-hidden bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" /> How It Works
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
              Two Integrated <span className="text-blue-600">Interfaces</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
              Reflect bridges clinical care and daily wellness through a
              seamless dual-platform experience.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Steps */}
            <div className="space-y-6">
              {[
                {
                  step: "01",
                  icon: Smartphone,
                  title: "User Self-Reporting",
                  desc: "Individuals track wellness metrics and engage with an AI companion. Data remains private, secure, and clinical-ready.",
                  color: "bg-blue-600",
                },
                {
                  step: "02",
                  icon: Bot,
                  title: "Intelligent Processing",
                  desc: "Our risk engine analyzes sentiment and engagement patterns to identify early signs of professional intervention needs.",
                  color: "bg-slate-900",
                },
                {
                  step: "03",
                  icon: LayoutDashboard,
                  title: "Clinical Response",
                  desc: "Professionals access a high-fidelity dashboard to monitor population health and manage localized interventions effectively.",
                  color: "bg-blue-600",
                },
              ].map(({ step, icon: Icon, title, desc, color }) => (
                <div
                  key={step}
                  className="group flex gap-5 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all duration-300"
                >
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-xl ${color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-blue-600 font-bold mb-1 uppercase tracking-widest">
                      STEP {step}
                    </div>
                    <h3 className="text-slate-900 font-bold text-lg mb-1">
                      {title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">
                      {desc}
                    </p>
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
      <section id="features" className="relative py-28 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold mb-6">
              <Star className="w-4 h-4" /> Core Features
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
              Advanced <span className="text-blue-600">Intelligence</span>{" "}
              Dashboard
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
              A comprehensive toolkit for proactive population mental health
              management.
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
              <div
                key={title}
                className="group relative p-8 rounded-3xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl ${color} bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
                      {tag}
                    </span>
                  </div>
                  <h3 className="text-slate-900 font-bold text-xl mb-3">
                    {title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARCHITECTURE ── */}
      <section
        id="architecture"
        className="relative py-28 overflow-hidden bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold mb-6">
              <TrendingUp className="w-4 h-4" /> System Architecture
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
              Integrated by <span className="text-blue-600">Design</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
              Three robust layers engineered for proactive mental health
              surveillance and response.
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
                  subtitle: "User Interface Layer",
                  items: [
                    "Mood & journal tracking",
                    "Safe-space AI interaction",
                    "Privacy-first reporting",
                    "Daily check-in cycles",
                  ],
                  color: "bg-blue-600",
                  borderColor: "border-slate-100",
                },
                {
                  icon: Brain,
                  title: "AI Risk Engine",
                  subtitle: "Intelligence Layer",
                  items: [
                    "NLP sentiment analysis",
                    "Behavioral pattern mining",
                    "Risk score computation",
                    "Orchestration agent",
                  ],
                  color: "bg-slate-900",
                  borderColor: "border-blue-200",
                  featured: true,
                },
                {
                  icon: LayoutDashboard,
                  title: "Admin Dashboard",
                  subtitle: "Clinical Command Center",
                  items: [
                    "Real-time risk monitoring",
                    "Intervention management",
                    "Population health data",
                    "Crisis alert systems",
                  ],
                  color: "bg-blue-600",
                  borderColor: "border-slate-100",
                },
              ].map(
                ({
                  icon: Icon,
                  title,
                  subtitle,
                  items,
                  color,
                  borderColor,
                  featured,
                }) => (
                  <div
                    key={title}
                    className={`relative p-8 rounded-3xl border bg-slate-50 ${featured ? "ring-2 ring-blue-600 shadow-2xl bg-white" : borderColor} transition-all hover:-translate-y-2 duration-300`}
                  >
                    {featured && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                        Core Intelligence
                      </div>
                    )}
                    <div
                      className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center shadow-xl mb-6`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-slate-900 font-extrabold text-xl mb-1">
                      {title}
                    </h3>
                    <p className="text-slate-500 text-sm mb-5 font-semibold">
                      {subtitle}
                    </p>
                    <ul className="space-y-3">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-slate-600 font-medium"
                        >
                          <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="relative py-28 overflow-hidden bg-slate-900">
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-bold mb-8 uppercase tracking-widest">
            Ready to deploy?
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Empower Professionals.{" "}
            <span className="text-blue-400">Support Lives.</span>
          </h2>
          <p className="text-slate-400 text-xl mb-10 max-w-2xl mx-auto font-medium">
            Join organizations across clinical and corporate sectors using
            Reflect for proactive mental health management.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={handleAdminLogin}
              className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-2xl transition-all shadow-xl shadow-blue-500/20 hover:scale-105 active:scale-95 text-lg"
            >
              Launch Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={handleSignIn}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold px-10 py-4 rounded-2xl transition-all text-lg"
            >
              <Smartphone className="w-5 h-5 text-blue-400" />
              User Portal
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-slate-200 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-900 font-bold text-lg">MindFlow</span>
            <span className="text-slate-500 text-sm ml-2 font-medium">
              · AI Mental Health Ecosystem
            </span>
          </div>
          <div className="text-slate-400 text-sm font-medium text-center">
            Professional Mental Health Intelligence Platform
          </div>
          <div className="flex items-center gap-6 text-slate-500 text-sm font-semibold">
            <a href="#" className="hover:text-blue-600 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors">
              Security
            </a>
            <a href="#" className="hover:text-blue-600 transition-colors">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
