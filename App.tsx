import React, { useState, useEffect } from 'react';
import AdminPanel from './components/admin/AdminPanel';
import Hero from './components/Hero';
import LectureGrid from './components/LectureGrid';
import { sampleLectures } from './constants';
import { Lecture } from './types';
import AITools from './components/AITools';
import WhatsAppCTA from './components/WhatsAppCTA';

type View = 'USER' | 'ADMIN' | 'AITOOLS';

const App: React.FC = () => {
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [view, setView] = useState<View>('USER');

  useEffect(() => {
    // Load lectures from localStorage on initial render
    try {
      const storedLectures = localStorage.getItem('ai-course-lectures');
      if (storedLectures) {
        setLectures(JSON.parse(storedLectures));
      } else {
        // If no lectures are stored, use the sample ones
        setLectures(sampleLectures);
        localStorage.setItem('ai-course-lectures', JSON.stringify(sampleLectures));
      }
    // Fix: Corrected syntax for the try-catch block by adding curly braces.
    } catch (error) {
      console.error("Error accessing localStorage:", error);
      setLectures(sampleLectures);
    }
  }, []);
  
  const saveLectures = (updatedLectures: Lecture[]) => {
    setLectures(updatedLectures);
    try {
      localStorage.setItem('ai-course-lectures', JSON.stringify(updatedLectures));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  };

  const handleAdminAccess = () => {
    const password = prompt("Please enter the admin password:");
    // NOTE: This is a simple client-side password for a static demo.
    // In a real-world application, a proper backend authentication system is required.
    if (password === "pakadmin2024") {
      setView('ADMIN');
    } else if (password !== null) { // User clicked OK but entered the wrong password
      alert("Incorrect password. Access denied.");
    }
    // If password is null, the user clicked "Cancel", so we do nothing.
  };

  const renderView = () => {
    switch (view) {
      case 'ADMIN':
        return <AdminPanel lectures={lectures} onSave={saveLectures} />;
      case 'AITOOLS':
        return <AITools />;
      case 'USER':
      default:
        return (
          <>
            <Hero />
            <main className="container mx-auto px-4 py-8 md:py-12 space-y-12">
              <WhatsAppCTA />
              <LectureGrid lectures={lectures} />
            </main>
          </>
        );
    }
  };

  const HeaderButton: React.FC<{ onClick: () => void; isActive: boolean; children: React.ReactNode }> = ({ onClick, isActive, children }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
          ? 'bg-[#01411C] text-white shadow-md'
          : 'text-gray-600 hover:bg-gray-200'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🇵🇰</span>
            <h1 className="text-xl md:text-2xl font-bold text-[#01411C]">AI Agent Course</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 p-1 bg-gray-100 rounded-lg">
            <HeaderButton onClick={() => setView('USER')} isActive={view === 'USER'}>
              Home
            </HeaderButton>
            <HeaderButton onClick={handleAdminAccess} isActive={view === 'ADMIN'}>
              Admin Panel
            </HeaderButton>
            <HeaderButton onClick={() => setView('AITOOLS')} isActive={view === 'AITOOLS'}>
              AI Playground
            </HeaderButton>
          </div>
        </nav>
      </header>

      {renderView()}

      <footer className="bg-[#01411C] text-white mt-12 py-6">
        <div className="container mx-auto text-center px-4">
          <p>&copy; {new Date().getFullYear()} AI Agent Mastery Course. Made with ❤️ in Pakistan.</p>
          <p className="text-sm text-gray-300 mt-1">Seekho, Samjho, aur Aagey Barho!</p>
        </div>
      </footer>
    </div>
  );
};

export default App;