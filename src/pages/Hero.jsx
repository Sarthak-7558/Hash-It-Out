import React from "react";
import {
  Sparkles,
  Zap,
  Shield,
  Brain,
  ArrowRight,
  Star,
  Github,
  Twitter,
  Linkedin,
  Download,
  Users,
  Rocket,
  Target,
  BarChart3,
  Lightbulb,
  Network
} from "lucide-react";

import { 
  SignInButton, 
  SignUpButton, 
  SignedIn, 
  SignedOut, 
  UserButton, 
  useAuth 
} from "@clerk/clerk-react";

// Local assets (screenshots + blackhole animation)
import Blackhole from "../assets/blackhole.webm";

// Landing page (Challenger) — responsive + blackhole animation + dummy preview
const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#071020] to-[#081022]">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071020] to-[#081022] opacity-90 pointer-events-none" />

      {/* Blackhole video (fill background) */}
      <video
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ transform: "translateY(-3%)", opacity: 0.35 }}
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={Blackhole} type="video/webm" />
        {/* fallback */}
      </video>

      {/* Animated stars layer */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Use CSS-friendly generation for responsiveness */}
        <div className="hidden sm:block">
          {[...Array(40)].map((_, i) => {
            const left = Math.floor(Math.random() * 100);
            const top = Math.floor(Math.random() * 100);
            const delay = (Math.random() * 6).toFixed(2);
            const size = Math.random() > 0.88 ? "w-1.5 h-1.5" : Math.random() > 0.7 ? "w-1.5 h-1.5" : "w-1 h-1";
            const opacity = (Math.random() * 0.6 + 0.2).toFixed(2);
            return (
              <span
                key={i}
                className={`absolute ${size} bg-white rounded-full animate-pulse`}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  animationDelay: `${delay}s`,
                  opacity,
                }}
              />
            );
          })}
        </div>
        {/* lighter stars for mobile */}
        <div className="sm:hidden">
          {[...Array(18)].map((_, i) => {
            const left = Math.floor(Math.random() * 100);
            const top = Math.floor(Math.random() * 100);
            const delay = (Math.random() * 6).toFixed(2);
            const size = "w-1 h-1";
            const opacity = (Math.random() * 0.6 + 0.2).toFixed(2);
            return (
              <span
                key={i}
                className={`absolute ${size} bg-white rounded-full animate-pulse`}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  animationDelay: `${delay}s`,
                  opacity,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* soft overlay to improve text contrast */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />

      {/* Hero content */}
      <div className="relative z-10 container mx-auto px-25 py-24 lg:py-36">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10">
          {/* Left: content */}
          <div className="w-full lg:w-1/2 text-left">
            <div className="mb-4 inline-flex items-center gap-3 bg-[#0b1220]/60 px-4 py-2 rounded-full border border-[#1b2a44]">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <span className="text-sm text-gray-300 font-medium">Web • Dashboard • Classes 1–10</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mt-4">
              CHALLENGER
            </h1>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mt-3">
              Learn. Compete. Excel.
            </h2>

            <p className="text-base sm:text-lg text-gray-300 mt-6 max-w-xl leading-relaxed">
              A competitive, class-based platform for students (Class 1–10). Practice subject-wise quizzes,
              track progress on a smart dashboard, earn coins & badges, and climb leaderboards — all from your web browser.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <SignInButton mode="modal">
              <button className="inline-flex items-center gap-2 justify-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-3 rounded-full font-semibold hover:scale-105 transform transition-shadow shadow-xl"

              >
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </button>
              </SignInButton>

              <button className="inline-flex items-center gap-2 justify-center border border-[#1b2a44] text-gray-300 px-5 py-3 rounded-full hover:border-purple-500 transition">
                View Dashboard
                <BarChart3 className="w-4 h-4" />
              </button>
            </div>

            {/* Stats grid — responsive */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl">
              <div className="bg-[#071022] p-4 rounded-xl border border-[#12243b] text-center">
                <div className="text-2xl font-bold text-white">120K+</div>
                <div className="text-sm text-gray-400">Students</div>
              </div>
              <div className="bg-[#071022] p-4 rounded-xl border border-[#12243b] text-center">
                <div className="text-2xl font-bold text-white">85%</div>
                <div className="text-sm text-gray-400">Avg Accuracy</div>
              </div>
              <div className="bg-[#071022] p-4 rounded-xl border border-[#12243b] text-center">
                <div className="text-2xl font-bold text-white">500K+</div>
                <div className="text-sm text-gray-400">Quizzes Taken</div>
              </div>
            </div>
          </div>

          {/* Right: preview (dummy) */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="w-full max-w-md lg:max-w-lg">
              {/* App preview frame (dummy) */}
              <div className="relative rounded-3xl overflow-hidden border border-[#12243b] bg-[#071426]/60 shadow-2xl">
                {/* Header mock */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-[#0f2a40] bg-gradient-to-b from-[#081423] to-transparent">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">OG</div>
                    <div>
                      <div className="text-sm text-gray-300 font-semibold">CHALLENGER</div>
                      <div className="text-xs text-gray-400">Preview (dummy)</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 px-2 py-1 rounded-md border border-[#0f2a40]">Class 8 • Math</div>
                </div>

                {/* Content area mock */}
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-3 bg-[#071826] rounded-lg border border-[#0f2a40]">
                      <div className="text-xs text-gray-400">Coins</div>
                      <div className="text-lg font-bold text-white">1,250</div>
                    </div>
                    <div className="p-3 bg-[#071826] rounded-lg border border-[#0f2a40]">
                      <div className="text-xs text-gray-400">Rank</div>
                      <div className="text-lg font-bold text-white">#24</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-xs text-gray-400 mb-2">Progress</div>
                    <div className="w-full bg-[#0b1b2b] rounded-full h-3">
                      <div className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" style={{ width: "62%" }} />
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm font-semibold text-white mb-2">Suggested Quiz</div>
                    <div className="p-3 bg-[#071826] rounded-lg border border-[#0f2a40]">
                      <div className="text-sm text-gray-200">Algebra — Fractions (10 Qs, 8 min)</div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="text-xs text-gray-400">Difficulty: Medium</div>
                        <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-xs text-white px-3 py-1 rounded-full">Start</button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-white mb-2">Recent Attempts</div>
                    <ul className="space-y-2">
                      <li className="flex items-center justify-between text-sm text-gray-300">
                        <span>Geometry — Angles</span>
                        <span className="text-xs text-gray-400">75% • +40 coins</span>
                      </li>
                      <li className="flex items-center justify-between text-sm text-gray-300">
                        <span>Arithmetic — Percent</span>
                        <span className="text-xs text-gray-400">62% • +25 coins</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Footer mock actions */}
                <div className="flex items-center justify-between px-5 py-3 border-t border-[#0f2a40] bg-[#06121b]">
                  <div className="text-xs text-gray-400">Last synced: 2h ago</div>
                  <div className="flex items-center gap-2">
                    <button className="text-xs px-3 py-1 border border-[#0f2a40] rounded-full text-gray-300">View Dashboard</button>
                    <button className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white">Quick Quiz</button>
                  </div>
                </div>
              </div>

              {/* small badges under preview */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-[#071022] rounded-lg border border-[#12243b]">
                  <div className="text-xs text-gray-400">Badges</div>
                  <div className="text-sm font-bold text-white">5</div>
                </div>
                <div className="text-center p-3 bg-[#071022] rounded-lg border border-[#12243b]">
                  <div className="text-xs text-gray-400">Streak</div>
                  <div className="text-sm font-bold text-white">7d</div>
                </div>
                <div className="text-center p-3 bg-[#071022] rounded-lg border border-[#12243b]">
                  <div className="text-xs text-gray-400">Certs</div>
                  <div className="text-sm font-bold text-white">2</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Features component (unchanged structure, responsive)
const Features = () => {
  const features = [
    {
      icon: Rocket,
      title: "Class-based Curriculum",
      description: "Subjects and topics tailored for Classes 1–10. Switch class anytime to see relevant subjects.",
      color: "purple"
    },
    {
      icon: Target,
      title: "Timed Quizzes & Challenges",
      description: "Practice with time-bound quizzes and friendly contests to sharpen speed and accuracy.",
      color: "blue"
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Secure student accounts and safe leaderboards — privacy-first by design.",
      color: "green"
    },
    {
      icon: Zap,
      title: "Instant Feedback",
      description: "Get detailed answer explanations, time breakdown, and tips to improve after every quiz.",
      color: "yellow"
    },
    {
      icon: Users,
      title: "Team & Class Leaderboards",
      description: "Track performance within your class, school, or compete globally on the leaderboard.",
      color: "pink"
    },
    {
      icon: BarChart3,
      title: "Smart Dashboard",
      description: "Personalized dashboard with performance charts, recent attempts and suggested topics.",
      color: "indigo"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-[#071022] to-[#081022]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-[#06111d]/50 px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-300">PLATFORM FEATURES</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Built for Students, Teachers & Schools
          </h2>
          <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto">
            Practice subject-wise quizzes, join contests, earn coins and certificates — all from a single dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/6 to-blue-500/6 rounded-2xl blur-lg group-hover:blur-xl transition duration-300"></div>
              <div className="relative bg-[#071426] rounded-2xl p-6 md:p-8 border border-[#11253a] h-full">
                <div className="w-12 h-12 rounded-xl bg-[#0b1b2f] flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm md:text-base">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials component (responsive)
const Testimonials = () => {
  const testimonials = [
    {
      name: "Ananya Sharma",
      role: "Class 10 Student",
      content: "Challenger helped me revise Maths topics quickly before my board exams. The timed quizzes were a life-saver!",
      avatar: "AS"
    },
    {
      name: "Rohit Mehta",
      role: "School Teacher",
      content: "I use Challenger to give practice tests to my class. The dashboard makes tracking progress effortless.",
      avatar: "RM"
    },
    {
      name: "Priya Nair",
      role: "Parent",
      content: "My child improved accuracy and speed after regular practice. The leaderboards motivate daily practice.",
      avatar: "PN"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-[#071022]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trusted by Students & Educators
          </h2>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
            Real results from classrooms and homes — built to improve learning outcomes and make practice engaging.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-500/10 rounded-2xl blur-lg group-hover:blur-xl transition duration-300"></div>
              <div className="relative bg-[#071426] rounded-2xl p-6 md:p-8 border border-[#11253a] h-full">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{t.name}</div>
                    <div className="text-sm text-gray-400">{t.role}</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">{t.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA section (responsive)
const CTA = () => {
  return (
    <section id="cta" className="py-20 bg-gradient-to-br from-[#05101a] to-[#071226]">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Level Up? <span className="text-indigo-300">Start Today</span></h2>
          <p className="text-base md:text-lg text-gray-400 mb-8">Sign up and get instant access to subject-wise quizzes, leaderboards, and your personal dashboard.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="inline-flex items-center gap-2 justify-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-3 rounded-full font-semibold hover:scale-105 transform transition shadow-lg">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="inline-flex items-center gap-2 justify-center border border-[#1b2a44] text-gray-300 px-5 py-3 rounded-full hover:border-purple-500 transition">
              <Download className="w-4 h-4" />
              Download Syllabus PDF
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-6">Free trial • Teacher & School plans available • Secure accounts</p>
        </div>
      </div>
    </section>
  );
};

// Footer (responsive)
const Footer = () => {
  return (
    <footer className="bg-[#04121a] border-t border-[#0f2234] py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-2xl font-bold text-white">CHALLENGER</div>
            <p className="text-gray-400 mt-4 leading-relaxed">The competitive learning platform for Classes 1–10. Practice, improve, and compete.</p>
            <div className="flex space-x-4 mt-6">
              <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Github className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {[
            {
              title: "Product",
              links: ["Features", "How it Works", "Pricing", "Dashboard", "Integrations"]
            },
            {
              title: "Company",
              links: ["About", "Blog", "Careers", "Press", "Contact"]
            },
            {
              title: "Resources",
              links: ["Syllabus", "Help Center", "Community", "Tutorials", "Status"]
            }
          ].map((section, index) => (
            <div key={index}>
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-gray-400 hover:text-white transition text-sm">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#0f2234] pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">© {new Date().getFullYear()} CHALLENGER. All rights reserved.</div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition">Terms</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main landing export
const Landing = () => {
  return (
    <div className="min-h-screen bg-[#071226] text-white">
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-sm bg-[#061426]/60 border-b border-[#0f2234]">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-lg font-bold">CHALLENGER</div>
            <div className="text-sm text-gray-400 hidden sm:block">Learn. Compete. Excel.</div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-gray-300">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#testimonials" className="hover:text-white transition">Testimonials</a>
            <a href="#cta" className="hover:text-white transition">Get Started</a>
            <button className="bg-[#0e2a44] px-4 py-2 rounded-full text-sm border border-[#12314a]">Login</button>
          </nav>

          {/* mobile menu placeholder */}
          <div className="md:hidden">
            <button className="px-3 py-2 rounded-md bg-[#0e2a44] border border-[#12314a]">Menu</button>
          </div>
        </div>
      </header>

      <main className="pt-20">
        <Hero />
        <Features />
        <Testimonials />
        <CTA />
        <Footer />
      </main>
    </div>
  );
};

export default Landing;
