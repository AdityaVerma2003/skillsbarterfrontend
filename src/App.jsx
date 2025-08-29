import  { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import DashBoard from './components/DashBoard';
import LandingPage from './components/LandingPage';
import SkillSelection from './components/SkillSelection';
import Login from './components/Login';
import Register from './components/Register';


function App() {
 const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        skills: [],
        interests: []
      });
 

  // --- Page Components ---
    return(
        <div>
        <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register formData={formData} setFormData={setFormData} />} />
        <Route path="/skills" element={<SkillSelection formData={formData} setFormData={setFormData} />} />
        <Route path="/dashboard" element={<DashBoard formData={formData} />} />

      </Routes>
        </div>

    );

}

export default App;
