import React from 'react';
import { SignedIn, SignedOut, SignInButton, SignUpButton } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';

function Landing() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-6 text-center">
      <SignedIn>
        <Navigate to="/home" replace />
      </SignedIn>
      
      <SignedOut>
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 mt-10">
            Welcome to the <span className="text-blue-600">Hackathon</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            This is a temporary landing page for the upcoming hackathon. Join us and build something amazing together!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <SignInButton mode="modal">
              <button className="px-8 py-3 text-lg font-semibold bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition shadow-md hover:shadow-lg">
                Sign In
              </button>
            </SignInButton>
            
            <SignUpButton mode="modal">
              <button className="px-8 py-3 text-lg font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md hover:shadow-lg">
                Sign Up
              </button>
            </SignUpButton>
          </div>
        </div>
      </SignedOut>
    </div>
  );
}

export default Landing;
