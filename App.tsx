import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import AcademicsPage from './pages/AcademicsPage';
import ContactPage from './pages/ContactPage';
import PhotoGalleryPage from './pages/PhotoGalleryPage';
import FacultyPage from './pages/FacultyPage';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage setCurrentPage={setCurrentPage} />;
      case Page.Courses:
        return <CoursesPage />;
      case Page.Academics:
        return <AcademicsPage />;
      case Page.Faculty:
        return <FacultyPage />;
      case Page.Contact:
        return <ContactPage />;
      case Page.PhotoGallery:
        return <PhotoGalleryPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col text-gray-800">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow pt-16"> {/* Add padding top to avoid content being hidden by sticky header */}
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default App;