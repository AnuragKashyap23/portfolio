import React, { useState, useEffect } from 'react';

const NavItem = ({ sectionId, label, isActive, onClick, isMobile = false }) => (
  <a
    href={`#${sectionId}`}
    onClick={(e) => {
      e.preventDefault();
      onClick(sectionId); 
    }}
    className={`
      px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 block
      ${isActive
        ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/50 scale-105'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
      }
      ${isMobile ? 'w-full text-center mt-1' : ''}
    `}
  >
    {label}
  </a>
);

const Navbar = ({ activeSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Close mobile menu
      setIsMobileMenuOpen(false);
      
      window.scrollTo({
        top: element.offsetTop - 80, 
        behavior: 'smooth'
      });

      window.history.pushState(null, '', `#${sectionId}`);
    }
  };

  useEffect(() => {
    const closeMenu = () => setIsMobileMenuOpen(false);
    window.addEventListener('scroll', closeMenu);
    return () => window.removeEventListener('scroll', closeMenu);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-gray-800/95 backdrop-blur-sm z-50 shadow-2xl shadow-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <span className="text-xl sm:text-2xl font-extrabold text-cyan-400 tracking-wide">
              Anurag<span className="text-white"> Kashyap</span>
            </span>
          </div>

          <div className="hidden md:flex flex-wrap justify-center gap-x-1 sm:gap-x-2">
            {navItems.map((item) => (
              <NavItem
                key={item.id}
                sectionId={item.id}
                label={item.label}
                isActive={activeSection === item.id}
                onClick={scrollToSection}
              />
            ))}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-700 focus:outline-none"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-4 space-y-2 bg-gray-800 border-t border-gray-700">
            {navItems.map((item) => (
              <NavItem
                key={item.id}
                sectionId={item.id}
                label={item.label}
                isActive={activeSection === item.id}
                onClick={scrollToSection}
                isMobile={true}
              />
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;