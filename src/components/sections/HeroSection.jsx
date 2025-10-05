import React from 'react';
import profileImageUrl from '../../assets/Anurag_profile.jpg';


const HeroSection = ({ data }) => {

  return (
    <div id="home" className="min-h-screen flex items-center justify-center bg-gray-900 pt-20">
      <div className="text-center max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="w-40 h-200px mx-auto mb-3 bg-gray-700 rounded-3xl flex items-center justify-center border-4 border-cyan-500 overflow-hidden transform hover:scale-105 transition-transform duration-500 shadow-2xl">
          <img
            src={profileImageUrl}
            alt="Anurag Kashyap Profile Photo"
            className="w-full h-full object-fill"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.style.display = 'none';
              e.target.parentNode.innerHTML = '<span class="text-6xl text-cyan-400 font-bold">AK</span>';
            }}
          />
        </div>
        <h1 className="text-5xl sm:text-7xl font-extrabold mb-4 leading-tight">
          Hi, I'm <span className="hero-title-glow">{data.name}</span>
        </h1>
        <p className="text-2xl sm:text-3xl text-gray-300 font-light mb-8 animate-fade-in" style={{animationDelay: '0.4s'}}>
          {data.title}
        </p>
        <p className="text-lg text-gray-400 max-w-3xl mx-auto animate-fade-in" style={{animationDelay: '0.6s'}}>
          {data.summary}
        </p>
        <div className="mt-10 flex justify-center space-x-4 animate-fade-in" style={{animationDelay: '0.8s'}}>
          <a href="#projects" className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 hover:shadow-cyan-500/80">
            View Projects
          </a>
          <a href="#contact" className="border-2 border-cyan-600 text-cyan-400 hover:bg-cyan-600 hover:text-white font-semibold py-3 px-8 rounded-full transition-colors transform hover:scale-105">
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;