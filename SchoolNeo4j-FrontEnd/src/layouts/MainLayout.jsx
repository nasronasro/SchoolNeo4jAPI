import { Outlet } from 'react-router-dom';
import Sidebar from '../componants/Sidebar';

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar remains constant */}
      <Sidebar /> 
      
      {/* Main content changes based on the URL */}
      <main className="flex-1 p-8">
        <Outlet /> 
      </main>
    </div>
  );
};

export default MainLayout;