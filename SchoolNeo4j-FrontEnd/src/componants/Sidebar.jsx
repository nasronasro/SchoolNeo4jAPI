import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  // We define the base classes here to keep the JSX clean
  const navLinkClasses = ({ isActive }) => 
    `block p-3 rounded-xl transition-all duration-200 ${
      isActive 
        ? 'bg-indigo-50 text-indigo-700 font-bold shadow-sm' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
    }`;

  return (
    <nav className="w-64 bg-white border-r border-slate-100 h-screen p-6 sticky top-0">
      <div className="flex items-center gap-2 mb-10 px-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
          </svg>
        </div>
        <h2 className="text-xl font-black text-slate-800 tracking-tight">StudentPortal</h2>
      </div>

      <ul className="space-y-2">
        <li>
          <NavLink to="/" className={navLinkClasses}>
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              Dashboard
            </div>
          </NavLink>
        </li>
        <li>
          <NavLink to="/search" className={navLinkClasses}>
             <div className="flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              Search Schools
            </div>
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/add-school" className={navLinkClasses}>
            <div className="flex items-center gap-3 font-medium text-red-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Admin: Add School
            </div>
          </NavLink>
        </li>
      </ul>

      {/* Optional: Footer section for the sidebar */}
      <div className="absolute bottom-8 left-6 right-6">
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <p className="text-xs text-slate-400 font-medium">Database</p>
          <p className="text-sm font-bold text-slate-700 uppercase tracking-tighter">Neo4j schoolsdb</p>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;