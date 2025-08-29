import React from 'react';
import { ArrowRight, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Benefits from './Benefits';
import logo from '../assets/logo.png';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="min-h-screen bg-black text-white relative overflow-hidden">

        {/* Animated background elements with SVG */}
        <div className="absolute inset-0 z-0">
          {/* SVG Grid Pattern */}
          <svg 
            className="absolute inset-0 w-full h-full" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 1000 1000" 
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <defs>
              <linearGradient id="gradient-hero" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Main Grid Lines */}
            <g stroke="url(#gradient-hero)" strokeWidth="2" opacity="1">
              {/* Vertical lines */}
              <line x1="100" y1="0" x2="100" y2="1000" />
              <line x1="200" y1="0" x2="200" y2="1000" />
              <line x1="300" y1="0" x2="300" y2="1000" />
              <line x1="400" y1="0" x2="400" y2="1000" />
              <line x1="500" y1="0" x2="500" y2="1000" />
              <line x1="600" y1="0" x2="600" y2="1000" />
              <line x1="700" y1="0" x2="700" y2="1000" />
              <line x1="800" y1="0" x2="800" y2="1000" />
              <line x1="900" y1="0" x2="900" y2="1000" />
              
              {/* Horizontal lines */}
              <line x1="0" y1="200" x2="1000" y2="200" />
              <line x1="0" y1="400" x2="1000" y2="400" />
              <line x1="0" y1="600" x2="1000" y2="600" />
              <line x1="0" y1="800" x2="1000" y2="800" />
            </g>

            {/* Abstract Weaving Pattern */}
            <g stroke="url(#gradient-hero)" strokeWidth="2" fill="none" opacity="1">
              <path d="M100 0 Q200 200 300 200 T500 400 T700 600 T900 800" />
              <path d="M900 0 Q800 200 700 200 T500 400 T300 600 T100 800" />
              <path d="M0 500 Q150 300 300 300 T600 500 T850 700 H1000" />
              <path d="M0 100 Q200 300 400 300 T800 100 T950 300" />
              <path d="M50 800 Q250 600 450 600 T750 800 T950 600" />
            </g>

            {/* Animated circles */}
            <g fill="url(#gradient-hero)" opacity="0.3">
              <circle cx="150" cy="150" r="2">
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="850" cy="300" r="2">
                <animate attributeName="opacity" values="0.8;0.3;0.8" dur="4s" repeatCount="indefinite" />
              </circle>
              <circle cx="300" cy="700" r="2">
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur="5s" repeatCount="indefinite" />
              </circle>
              <circle cx="700" cy="850" r="2">
                <animate attributeName="opacity" values="0.8;0.3;0.8" dur="3.5s" repeatCount="indefinite" />
              </circle>
            </g>
          </svg>

          {/* Gradient blur circles - keeping your original animations */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-900 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-900 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-200"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-900 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-400"></div>
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 p-6 md:p-12">
          {/* Navigation */}
          <nav className="flex justify-between items-center mb-16">
            <div className="text-3xl font-bold ">
              <div className="">
                <img src={logo} alt="Loom Logo" className="w-82 h-52 inline-block" />
              </div>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="text-white hover:text-white transition-colors duration-200 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 rounded-full py-2 px-4 flex items-center gap-1 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Sign In
              <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </nav>

          {/* Hero Section */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="max-w-5xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                The Fabric of
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent block">
                  {' '}Shared 
                </span>
                <span className="block"> Knowledge</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-400 mb-16 max-w-3xl mx-auto leading-relaxed">
                Connect with like-minded individuals and exchange expertise without spending a dime. Learn, teach, and grow together.
              </p>

              <button
                onClick={() => navigate('/register')}
                className="group bg-gray-800 text-white font-semibold py-4 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:bg-gray-700 hover:shadow-xl flex items-center gap-3 mx-auto"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>

            {/* Features Grid */}

          </div>
        </div>

        {/* Custom scrollbar styles */}
        <style jsx>{`
          ::-webkit-scrollbar {
            width: 12px;
          }
          ::-webkit-scrollbar-track {
            background: #111827;
            border-radius: 10px;
          }
          ::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #8b5cf6, #06b6d4);
            border-radius: 10px;
            border: 3px solid #1f2937;
          }
          ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #7c3aed, #0891b2);
          }
        `}</style>
      </div>
      
      {/* Benefits Component Placeholder */}
      <Benefits /> 
    </>
  );
};

export default LandingPage;