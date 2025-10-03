import React, { useState, useEffect } from 'react';
import Navbar from './components/common/Navbar';
import HeroSection from './components/sections/HeroSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import EducationSection from './components/sections/EducationSection';           
import CertificationsSection from './components/sections/CertificationsSection';
import ContactSection from './components/sections/ContactSection';
import { portfolioData } from './data/portfolioData';
import './styles/animations.css';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'education', 'certifications', 'contact'];
      let current = 'home';
      const halfViewport = window.innerHeight / 2;

      sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= halfViewport && rect.bottom >= halfViewport) {
            current = id;
          }
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans antialiased">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main>
        <HeroSection data={portfolioData} />
        <SkillsSection data={portfolioData} />
        <ProjectsSection data={portfolioData} />
        <EducationSection data={portfolioData} />          
        <CertificationsSection data={portfolioData} /> 
        <ContactSection data={portfolioData} />
      </main>

      <footer className="bg-gray-800 text-center py-6 border-t border-gray-700">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {portfolioData.name}. Built with React & Tailwind CSS.
        </p>
      </footer>
    </div>
  );
};

export default App;