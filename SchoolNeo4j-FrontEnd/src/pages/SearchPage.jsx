import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '../hooks/useApi';

const CATEGORIES = {
  "Backend": ["Java", "C#", "Node.js", "Python", "Go"],
  "Frontend": ["React", "Tailwind", "Angular", "Vue", "Next.js"],
  "AI & Data": ["Python", "TensorFlow", "Scikit-Learn", "PyTorch"],
  "DevOps": ["Docker", "Kubernetes", "AWS", "Azure", "Jenkins"]
};

const SearchPage = () => {
  const { searchSchools } = useApi();
  const [selectedTechs, setSelectedTechs] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggleTech = (tech) => {
    setSelectedTechs(prev => 
      prev.includes(tech) ? prev.filter(t => t !== tech) : [...prev, tech]
    );
  };

  const handleSearch = async () => {
    if (selectedTechs.length === 0) return;
    setLoading(true);
    try {
      const data = await searchSchools(selectedTechs);
      setResults(data);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
      {/* LEFT: Filter Sidebar */}
      <aside className="w-full lg:w-80 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 h-fit sticky top-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800">Filters</h2>
          <span className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded text-xs font-bold">
            {selectedTechs.length} Selected
          </span>
        </div>

        {Object.entries(CATEGORIES).map(([category, techs]) => (
          <div key={category} className="mb-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-1">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {techs.map(tech => (
                <button
                  key={tech}
                  onClick={() => toggleTech(tech)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                    selectedTechs.includes(tech)
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        ))}

        <button
          onClick={handleSearch}
          disabled={selectedTechs.length === 0 || loading}
          className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-black transition-all disabled:bg-slate-300 disabled:cursor-not-allowed mt-4 shadow-lg shadow-slate-200"
        >
          {loading ? 'Analyzing Graph...' : 'Find Best Schools'}
        </button>
      </aside>

      {/* RIGHT: Results List */}
      <section className="flex-1">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">
            {results.length > 0 ? 'Top Recommendations' : 'Select technologies to start'}
          </h1>
        </div>

        {results.length === 0 && !loading && (
          <div className="bg-indigo-50 border-2 border-dashed border-indigo-200 rounded-3xl p-20 text-center">
            <p className="text-indigo-600 font-medium">Your future school is just a few clicks away.</p>
          </div>
        )}

        <div className="grid gap-4">
          {results.map((school) => (
            <Link 
              to={`/school/${school.schoolName}`}
              key={school.schoolName}
              className="group bg-white p-6 rounded-3xl border border-slate-200 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-50/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div>
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                  {school.schoolName}
                </h3>
                <div className="flex flex-wrap gap-2 mt-3">
                  {school.matchedTechs.map(tech => (
                    <span key={tech} className="text-[10px] font-black uppercase tracking-wider text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-100">
                      ✓ {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-8">
                <div className="text-right">
                  <div className="text-3xl font-black text-indigo-600">{school.matchPercentage}%</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Match Score</div>
                </div>
                <div className="bg-slate-50 p-2 rounded-xl group-hover:bg-indigo-50 transition-colors">
                  <svg className="w-6 h-6 text-slate-400 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SearchPage;