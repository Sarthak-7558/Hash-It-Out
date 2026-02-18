import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
  useAuth
} from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isSignedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isSignedIn) {
      // Proactively navigate to app if signed in
      // navigate("/app"); 
    }
  }, [isSignedIn, navigate]);

  const navLinks = [
    { name: "How it Works", href: "#how-it-works" },
    { name: "Features", href: "#features" },
    { name: "Architecture", href: "#architecture" },
    { name: "Admin", href: "/admin" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full backdrop-blur-lg bg-white/70 text-slate-900 py-4 px-6 md:px-12 flex items-center justify-between z-50 border-b border-slate-100/50">
      {/* Logo */}
      <div
        className="text-xl font-bold flex items-center space-x-2 cursor-pointer group"
        onClick={() => navigate("/")}
      >
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
          <img src="/logo.png" alt="" className="w-5 h-5 brightness-0 invert" />
        </div>
        <span className="tracking-tight text-slate-900">Reflect</span>
      </div>

      {/* Desktop Navigation */}
      <ul className="hidden md:flex space-x-10 text-sm font-semibold text-slate-600">
        {navLinks.map((item) => (
          <li
            key={item.name}
            className="hover:text-blue-600 transition duration-300 cursor-pointer"
          >
            {item.href.startsWith("#") ? (
              <a href={item.href}>{item.name}</a>
            ) : (
              <span onClick={() => navigate(item.href)}>{item.name}</span>
            )}
          </li>
        ))}
      </ul>

      {/* Auth Buttons (Desktop) */}
      <div className="hidden md:flex items-center space-x-4">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="text-sm font-bold text-slate-600 hover:text-blue-600 transition duration-300 px-4 py-2">
              Login
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="bg-slate-900 hover:bg-slate-800 text-white py-2.5 px-6 rounded-xl text-sm font-bold shadow-lg shadow-slate-200 transition duration-300">
              Get Started
            </button>
          </SignUpButton>
        </SignedOut>

        <SignedIn>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/app')}
              className="px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition"
            >
              Dashboard
            </button>
            <UserButton afterSignOutUrl="/" />
          </div>
        </SignedIn>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-slate-900 text-2xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-slate-100 p-6 shadow-xl flex flex-col items-center space-y-6 md:hidden animate-in slide-in-from-top-2 duration-300">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-lg font-semibold text-slate-600 hover:text-blue-600 transition duration-300"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <SignedOut>
            <div className="flex flex-col w-full gap-3 pt-4 border-t border-slate-50">
              <SignInButton mode="modal">
                <button className="w-full py-3 font-bold text-slate-600">Login</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200">
                  Get Started
                </button>
              </SignUpButton>
            </div>
          </SignedOut>
          <SignedIn>
            <div className="pt-4 border-t border-slate-50 w-full flex justify-center">
              <UserButton afterSignOutUrl="/" />
            </div>
          </SignedIn>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
