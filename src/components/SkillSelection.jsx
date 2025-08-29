import React, { useState } from "react";
import { ChevronRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const SkillSelection = ({ formData, setFormData }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState("skills");

  // Selected items
  const [selectedSkills, setSelectedSkills] = useState([]); // [{ name, level }]
  const [selectedInterests, setSelectedInterests] = useState([]); // [string]

  const categories = [
    "Arts & Creativity",
    "Beauty & Hair",
    "Business & Commercial",
    "Caretaking & Sitting",
    "Chatting & Networking",
    "Cleaning & Organising",
    "Cooking & Dining",
    "DIY & Repairs",
    "Education & Academics",
    "Fitness & Sports",
    "Health & Wellness",
    "Home & Garden",
    "Languages & Translation",
    "Music & Entertainment",
    "Photo & Video",
    "Social Media & Marketing",
  ];

  const levels = ["Beginner", "Intermediate", "Expert"];

  // --- API submit
  const handleFinalRegistration = async (data) => {
     try {
      const response = await axios.post("http://localhost:3000/api/user/register", {
        ...formData,
        skills: data.skills,
        interests: data.interests
      });
      console.log('Registration successful:', response.data);
      setFormData({
        ...formData,
        skills: data.skills,
        interests: data.interests
      });
      navigate('/dashboard');
    } catch (err) {
      console.error('Registration error:', err.response?.data || err.message);
    }
  };

  // --- Skills helpers
  const toggleSkill = (skillName) => {
    const exists = selectedSkills.find((s) => s.name === skillName);
    if (exists) {
      setSelectedSkills((prev) => prev.filter((s) => s.name !== skillName));
    } else {
      setSelectedSkills((prev) => [...prev, { name: skillName, level: "Beginner" }]);
    }
  };

  const updateLevel = (skillName, newLevel) => {
    setSelectedSkills((prev) =>
      prev.map((s) => (s.name === skillName ? { ...s, level: newLevel } : s))
    );
  };

  // --- Interests helpers
  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleNextStep = () => setStep("interests");
  const handleGoBack = () => setStep("skills");
  const handleFinish = () =>
    handleFinalRegistration({ skills: selectedSkills, interests: selectedInterests });

  // --- UI
  if (step === "skills") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center px-6 py-10">
        <div className="relative w-full max-w-2xl text-center mb-8">
          <button
            onClick={() => navigate("/register")}
            className="absolute top-0 left-0 text-gray-400 hover:text-white transition-colors"
          >
            ← Back
          </button>
          <h2 className="text-3xl font-bold text-white mb-2">What are your skills?</h2>
          <p className="text-gray-300">
            Select the skills you can offer and set your proficiency.
          </p>
        </div>

        <div className="w-full max-w-2xl mb-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map((cat) => {
              const selected = selectedSkills.find((s) => s.name === cat);
              return (
                <div
                  key={cat}
                  className={`rounded-xl border p-3 transition-all ${
                    selected
                      ? "bg-pink-600/90 border-pink-400 text-white shadow-lg"
                      : "bg-white/5 border-white/20 text-gray-300"
                  }`}
                >
                  {/* Header button toggles selection */}
                  <button
                    type="button"
                    onClick={() => toggleSkill(cat)}
                    className="w-full text-left font-medium"
                  >
                    {cat}
                    <div className="text-xs opacity-80">
                      {selected ? "Selected" : "Tap to select"}
                    </div>
                  </button>

                  {/* Level dropdown appears only when selected.
                      Stop event bubbling so it doesn’t toggle the card */}
                  {selected && (
                    <div className="mt-2">
                      <label className="text-xs text-white/90">Proficiency</label>
                      <select
                        value={selected.level}
                        onChange={(e) => updateLevel(cat, e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                        onTouchStart={(e) => e.stopPropagation()}
                        className="w-full mt-1 p-2 rounded bg-slate-800 text-white text-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-400"
                      >
                        {levels.map((lvl) => (
                          <option key={lvl} value={lvl} className="bg-slate-800">
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleNextStep}
          disabled={selectedSkills.length === 0}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    );
  }

  // Interests step
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center px-6 py-10">
      <div className="relative w-full max-w-2xl text-center mb-8">
        <button
          onClick={handleGoBack}
          className="absolute top-0 left-0 text-gray-400 hover:text-white transition-colors"
        >
          ← Back
        </button>
        <h2 className="text-3xl font-bold text-white mb-2">What are you interested in?</h2>
        <p className="text-gray-300">Select the skills you want to learn.</p>
      </div>

      <div className="w-full max-w-2xl mb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {categories.map((cat) => (
            <button
              key={cat + "-interest"}
              onClick={() => toggleInterest(cat)}
              className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                selectedInterests.includes(cat)
                  ? "bg-cyan-600 border-cyan-400 text-white shadow-lg"
                  : "bg-white/5 border-white/20 text-gray-300 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleFinish}
        disabled={selectedInterests.length === 0}
        className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
      >
        Finish
        <Sparkles className="w-5 h-5" />
      </button>
    </div>
  );
};

export default SkillSelection;
