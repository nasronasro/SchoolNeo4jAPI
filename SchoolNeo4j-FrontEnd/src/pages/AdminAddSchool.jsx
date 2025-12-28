import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../hooks/useApi';

const AdminAddSchool = () => {
  const { createSchool } = useApi();
  const navigate = useNavigate();

  // 1. State for the Form Fields
  const [formData, setFormData] = useState({
    name: "",
    fullName: "",
    city: "",
    type: "Public", // Default value
    students: 0
  });

  // 2. State for Technology Tags
  const [techInput, setTechInput] = useState("");
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Add Tag logic
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && techInput.trim()) {
      e.preventDefault();
      if (!technologies.includes(techInput.trim())) {
        setTechnologies([...technologies, techInput.trim()]);
      }
      setTechInput("");
    }
  };

  const removeTech = (techToRemove) => {
    setTechnologies(technologies.filter(t => t !== techToRemove));
  };

  // Submit Logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...formData,
      students: parseInt(formData.students), // Ensure it's an int for C#
      technologies: technologies
    };

    try {
      await createSchool(payload);
      alert("Success! School added to the Graph Database.");
      navigate('/search'); // Go to search to see the new school
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Error: Make sure the backend is running and the technologies exist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-slate-900">Admin Management</h1>
        <p className="text-slate-500 text-lg">Register a new institution in the Neo4j database.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left Column: General Info */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Short Name (Acronym)</label>
              <input required name="name" value={formData.name} onChange={handleChange}
                placeholder="e.g. ENSAO" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Institution Name</label>
              <input required name="fullName" value={formData.fullName} onChange={handleChange}
                placeholder="e.g. Ecole Nationale des Sciences Appliquées" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
          </div>

          {/* Right Column: Metadata */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">City</label>
                <input required name="city" value={formData.city} onChange={handleChange}
                  placeholder="e.g. Oujda" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Student Count</label>
                <input required type="number" name="students" value={formData.students} onChange={handleChange}
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">School Type</label>
              <select name="type" value={formData.type} onChange={handleChange}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none">
                <option value="Public">Public</option>
                <option value="Private">Private</option>
                <option value="Semi-Public">Semi-Public</option>
              </select>
            </div>
          </div>

          {/* Technology Section - Full Width */}
          <div className="md:col-span-2 pt-6 border-t border-slate-100">
            <label className="block text-sm font-bold text-slate-700 mb-2">Assign Technologies (Curriculum)</label>
            <p className="text-xs text-slate-400 mb-4 font-medium italic underline">Type a tech (e.g. React) and press ENTER to add</p>
            
            <div className="flex flex-wrap gap-2 p-4 bg-slate-900 rounded-2xl min-h-[80px]">
              {technologies.map(t => (
                <span key={t} className="flex items-center gap-2 bg-indigo-500 text-white px-4 py-1.5 rounded-full text-sm font-bold animate-in fade-in zoom-in duration-300">
                  {t}
                  <button type="button" onClick={() => removeTech(t)} className="hover:text-red-300 text-lg leading-none">×</button>
                </span>
              ))}
              <input 
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={technologies.length === 0 ? "Type here..." : ""}
                className="bg-transparent border-none outline-none text-white flex-1 min-w-[150px]"
              />
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-5 rounded-3xl font-black text-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 disabled:bg-slate-300"
        >
          {loading ? "SYNCING WITH NEO4J..." : "PUBLISH SCHOOL"}
        </button>
      </form>
    </div>
  );
};

export default AdminAddSchool;