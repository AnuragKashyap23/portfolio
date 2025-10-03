import React from 'react';

const PortfolioSection = ({ id, title, children, imageUrl = '' }) => {
  const sectionStyle = imageUrl ? { backgroundImage: `url('${imageUrl}')` } : {};

  return (
    <section 
      id={id} 
      className="py-16 md:py-24 relative overflow-hidden bg-gray-900 bg-img-section" 
      style={sectionStyle} 
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-cyan-400 mb-12 text-center border-b-4 border-cyan-700/50 pb-2 z-20 relative">
          {title}
        </h2>
        <div className="animate-fade-in z-20 relative" style={{ animationDelay: '0.2s' }}>
          {children}
        </div>
      </div>
    </section>
  );  
};

export default PortfolioSection;