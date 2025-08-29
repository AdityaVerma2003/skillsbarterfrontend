import React, { useState } from 'react';
import { ArrowRight, Users, Sparkles, Shield, ChevronRight, Eye, EyeOff, User, Mail, Lock, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Scrollbar styles for a sleek look */}
      <style jsx>{`
        ::-webkit-scrollbar {
          width: 12px;
        }
        ::-webkit-scrollbar-track {
          background: #111827; /* A very dark gray/black */
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #8b5cf6, #06b6d4); /* from-purple-500 to-cyan-500 */
          border-radius: 10px;
          border: 3px solid #1f2937; /* A darker gray border to make it pop */
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #7c3aed, #0891b2);
        }
      `}</style>

      {/* Subtle animated background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-900 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-900 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-200"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-900 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-400"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 p-6 md:p-12">
        {/* Navigation */}
        <nav className="flex justify-between items-center mb-24">
          <div className="text-3xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              SkillSwap
            </span>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="text-gray-300 hover:text-white transition-colors duration-200"
          >
            Sign In
          </button>
        </nav>

        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Trade Your
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent block">
                {' '}Skills
              </span>
              <span className="block"> Not Money</span>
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
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-24">
            <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-white font-semibold text-xl mb-2">Connect</h3>
              <p className="text-gray-400">Find people with complementary skills and build meaningful connections.</p>
            </div>

            <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              <div className="bg-gradient-to-r from-pink-500 to-pink-600 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-white font-semibold text-xl mb-2">Exchange</h3>
              <p className="text-gray-400">Trade your expertise for new skills in a fair and balanced ecosystem.</p>
            </div>

            <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-white font-semibold text-xl mb-2">Secure</h3>
              <p className="text-gray-400">Safe and verified platform with a community-driven trust system.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
    
export default LandingPage;
