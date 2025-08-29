import React from 'react';
import { Zap, Target, Users } from 'lucide-react';

const Benefits = () => {
  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 - Your Expertise Combined Growth */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your Expertise
            </h2>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Combined Growth
            </h3>
            <p className="text-gray-600 leading-relaxed">
             Transform your skills into something meaningful. Share the expertise you've mastered on your journey, and build mastery by teaching others. This is how you cement your reputation among peers. Your unique knowledge becomes your signature contribution to a community that values what only you can bring.
            </p>
          </div>

          {/* Card 2 - Connect beyond boundaries */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-blue-600 mb-2">
              Connect beyond
            </h2>
            <h2 className="text-2xl font-bold text-blue-600 mb-2">
              boundaries.
            </h2>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Find your people.
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Discover connections that last a lifetime. Loom helps you find like-minded peers based on what you want to learn, fostering a spirit of community and collaboration. You'll form connections that you wouldn't naturally find in such a large community, we can promise!
            </p>
          </div>

          {/* Card 3 - Learn what matters */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Learn what matters
            </h2>
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              From those who know
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Direct knowledge from peers who've mastered it firsthand. Practical skills and insider insights you won't find in the classroom. Find the exact skills you need to succeed and beyond.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Benefits;