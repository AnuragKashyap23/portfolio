import React from 'react';

const NavItem = ({ sectionId, label, isActive, onClick }) => (
  <a
    href={`#${sectionId}`}
    onClick={() => onClick(sectionId)}
    className={`
      px-3 py-2 rounded-full text-sm font-medium transition-all duration-300
      ${isActive
        ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/50 scale-105'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
      }
    `}
  >
    {label}
  </a>
);

const Navbar = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },           // ← UPDATED
    { id: "certifications", label: "Certifications" }, // ← NEW
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-gray-800/95 backdrop-blur-sm z-50 shadow-2xl shadow-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <span className="text-2xl font-extrabold text-cyan-400 tracking-wider">
              AK<span className="text-white">.dev</span>
            </span>
          </div>
          <div className="flex space-x-1 sm:space-x-2">
            {navItems.map(item => (
              <NavItem
                key={item.id}
                sectionId={item.id}
                label={item.label}
                isActive={activeSection === item.id}
                onClick={setActiveSection}
              />
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;