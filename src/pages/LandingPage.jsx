import React from "react";
import Landing from "./Hero";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="relative">
      <Landing />
      {/* HR Dashboard Navigation Trigger */}
      {/* <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50">
        <button
          onClick={() => navigate("/app/hr-dashboard")}
          className="px-6 py-3 bg-indigo-600/10 hover:bg-indigo-600 border border-indigo-500/30 hover:border-indigo-500 text-indigo-400 hover:text-white rounded-xl font-bold transition-all duration-300 backdrop-blur-md shadow-xl shadow-indigo-500/10"
        >
          Access HR Portal
        </button>
      </div> */}
    </div>
  );
}

export default LandingPage;
