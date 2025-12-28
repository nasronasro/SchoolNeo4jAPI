import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import SchoolDetail from './pages/SchoolDetail';
import AdminAddSchool from './pages/AdminAddSchool';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* All routes inside this block will use the MainLayout */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="school/:id" element={<SchoolDetail />} />
          <Route path="/admin/add-school" element={<AdminAddSchool />} />
        </Route>
        
        {/* Error Page (Outside of layout if preferred) */}
        <Route path="*" element={<div className="p-20">404 - Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;