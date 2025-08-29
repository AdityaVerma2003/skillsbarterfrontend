import React, { useState } from 'react';
import { ArrowRight, Users, Sparkles, Shield, ChevronRight, Eye, EyeOff, User, Mail, Lock, Tag, Settings, Plus, X, Star, Code, Palette, Music, Camera, Book, Coffee, Gamepad2, Heart, Cpu, Wrench, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DashboardPage = ({ formData }) => {
  const navigate = useNavigate();
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: formData?.name || 'John Doe',
    skills: ['React', 'JavaScript', 'Node.js'],
    interests: ['Web Development', 'AI/ML', 'Design'],
    barterFor: ['Python', 'UI/UX Design', 'Photography']
  });
  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');
  const [newBarterSkill, setNewBarterSkill] = useState('');

  // Custom scrollbar styles
  const scrollbarStyles = `
    <style>
      .custom-scrollbar::-webkit-scrollbar {
        height: 8px;
      }
      
      .custom-scrollbar::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 10px;
        margin: 0 20px;
      }
      
      .custom-scrollbar::-webkit-scrollbar-thumb {
        background: linear-gradient(90deg, #8b5cf6, #3b82f6);
        border-radius: 10px;
        border: 2px solid rgba(255, 255, 255, 0.1);
      }
      
      .custom-scrollbar::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(90deg, #7c3aed, #2563eb);
        transform: scale(1.1);
      }
      
      .custom-scrollbar::-webkit-scrollbar-corner {
        background: transparent;
      }
      
      /* For Firefox */
      .custom-scrollbar {
        scrollbar-width: thin;
        scrollbar-color: #8b5cf6 rgba(255, 255, 255, 0.1);
      }
    </style>
  `;

  // Sample user data for recommendations
  const recommendedUsers = [
    {
      id: 1,
      name: 'Alice Johnson',
      avatar: '👩‍💻',
      skills: ['Python', 'Machine Learning', 'Data Science'],
      barterFor: ['React', 'Frontend Development', 'UI/UX'],
      matchScore: 95
    },
    {
      id: 2,
      name: 'Mike Chen',
      avatar: '👨‍🎨',
      skills: ['UI/UX Design', 'Figma', 'Photoshop'],
      barterFor: ['JavaScript', 'Web Development', 'Backend'],
      matchScore: 88
    },
    {
      id: 3,
      name: 'Sarah Williams',
      avatar: '👩‍📊',
      skills: ['Digital Marketing', 'SEO', 'Content Strategy'],
      barterFor: ['Web Development', 'React', 'Database Design'],
      matchScore: 82
    },
    {
      id: 4,
      name: 'David Kumar',
      avatar: '👨‍💼',
      skills: ['Project Management', 'Agile', 'Leadership'],
      barterFor: ['Python', 'Data Analysis', 'AI/ML'],
      matchScore: 79
    }
  ];

  const aiRecommendedUsers = [
    {
      id: 5,
      name: 'Emma Rodriguez',
      avatar: '👩‍🔬',
      skills: ['Data Analytics', 'R', 'Statistics'],
      barterFor: ['JavaScript', 'React', 'Web APIs'],
      matchScore: 91
    },
    {
      id: 6,
      name: 'James Park',
      avatar: '👨‍🚀',
      skills: ['DevOps', 'AWS', 'Docker'],
      barterFor: ['Frontend', 'React', 'TypeScript'],
      matchScore: 87
    },
    {
      id: 7,
      name: 'Lisa Thompson',
      avatar: '👩‍🎓',
      skills: ['Technical Writing', 'Documentation', 'Research'],
      barterFor: ['Web Development', 'JavaScript', 'Node.js'],
      matchScore: 84
    },
    {
      id: 8,
      name: 'Alex Morgan',
      avatar: '👨‍🎮',
      skills: ['Game Development', 'Unity', 'C#'],
      barterFor: ['Web Development', 'React', 'Frontend'],
      matchScore: 76
    }
  ];

  const addSkill = (type) => {
    if (type === 'skills' && newSkill.trim()) {
      setUserProfile(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    } else if (type === 'interests' && newInterest.trim()) {
      setUserProfile(prev => ({
        ...prev,
        interests: [...prev.interests, newInterest.trim()]
      }));
      setNewInterest('');
    } else if (type === 'barterFor' && newBarterSkill.trim()) {
      setUserProfile(prev => ({
        ...prev,
        barterFor: [...prev.barterFor, newBarterSkill.trim()]
      }));
      setNewBarterSkill('');
    }
  };

  const removeItem = (type, index) => {
    setUserProfile(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const UserCard = ({ user, isAI = false }) => (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 min-w-[300px] hover:bg-white/15 transition-all duration-300 border border-white/20">
      <div className="flex items-center gap-4 mb-4">
        <div className="text-4xl">{user.avatar}</div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white">{user.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm text-purple-200">{user.matchScore}% match</span>
          </div>
        </div>
        {isAI && <Sparkles className="w-5 h-5 text-purple-400" />}
      </div>

      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-medium text-purple-200 mb-2">Skills they have:</h4>
          <div className="flex flex-wrap gap-2">
            {user.skills.map((skill, index) => (
              <span key={index} className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs border border-green-500/30">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-purple-200 mb-2">Looking to learn:</h4>
          <div className="flex flex-wrap gap-2">
            {user.barterFor.map((skill, index) => (
              <span key={index} className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs border border-blue-500/30">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2">
        Connect <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Inject custom scrollbar styles */}
      <div dangerouslySetInnerHTML={{ __html: scrollbarStyles }} />

      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {userProfile.name}!</h1>
            <p className="text-purple-200">Ready to connect and learn?</p>
          </div>
          <div className='flex items-center gap-4'> <button
            onClick={() => setShowProfileModal(true)}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
          >
            <User className="w-4 h-4" />
             Profile
          </button>
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>


        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-12">
        {/* Recommendations based on interests */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold">Recommendations based on your interests</h2>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
            {recommendedUsers.map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        </section>

        {/* AI Recommendations */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold">AI Recommendations</h2>
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-xs px-2 py-1 rounded-full">SMART</span>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
            {aiRecommendedUsers.map(user => (
              <UserCard key={user.id} user={user} isAI={true} />
            ))}
          </div>
        </section>
      </div>

      {/* Profile Update Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-xl font-semibold">Update Profile</h3>
              <button
                onClick={() => setShowProfileModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">Name</label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) => setUserProfile(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Skills */}
              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">Your Skills</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skill..."
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                    onKeyPress={(e) => e.key === 'Enter' && addSkill('skills')}
                  />
                  <button
                    onClick={() => addSkill('skills')}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {userProfile.skills.map((skill, index) => (
                    <span key={index} className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm border border-green-500/30 flex items-center gap-2">
                      {skill}
                      <button
                        onClick={() => removeItem('skills', index)}
                        className="text-green-300 hover:text-red-300"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">Your Interests</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newInterest}
                    onChange={(e) => setNewInterest(e.target.value)}
                    placeholder="Add an interest..."
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                    onKeyPress={(e) => e.key === 'Enter' && addSkill('interests')}
                  />
                  <button
                    onClick={() => addSkill('interests')}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {userProfile.interests.map((interest, index) => (
                    <span key={index} className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm border border-purple-500/30 flex items-center gap-2">
                      {interest}
                      <button
                        onClick={() => removeItem('interests', index)}
                        className="text-purple-300 hover:text-red-300"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills to Barter For */}
              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">Skills You Want to Learn</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newBarterSkill}
                    onChange={(e) => setNewBarterSkill(e.target.value)}
                    placeholder="Add a skill you want to learn..."
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                    onKeyPress={(e) => e.key === 'Enter' && addSkill('barterFor')}
                  />
                  <button
                    onClick={() => addSkill('barterFor')}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {userProfile.barterFor.map((skill, index) => (
                    <span key={index} className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-500/30 flex items-center gap-2">
                      {skill}
                      <button
                        onClick={() => removeItem('barterFor', index)}
                        className="text-blue-300 hover:text-red-300"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-white/10 flex justify-end gap-3">
              <button
                onClick={() => setShowProfileModal(false)}
                className="px-6 py-2 text-gray-300 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowProfileModal(false)}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;