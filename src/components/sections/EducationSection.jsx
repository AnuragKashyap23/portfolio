import React from 'react';
import PortfolioSection from '../common/PortfolioSection';
import { GraduationCapIcon } from '../icons/Icons';

const EducationSection = ({ data }) => {
  const imageUrl = "https://placehold.co/1920x1080/1a202c/14b8a6?text=Education+Journey";

  return (
    <PortfolioSection id="education" title="Education Timeline" imageUrl={imageUrl}>
      <p className="text-lg text-gray-400 text-center mb-12">
        My academic journey and qualifications that shaped my technical foundation.
      </p>
      
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-teal-500 transition-transform duration-500 hover:scale-[1.02]" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-3xl font-bold text-teal-400 mb-8 flex items-center justify-center">
            <GraduationCapIcon className="w-8 h-8 mr-3" />
            Academic Qualifications
          </h3>
          
          <div className="space-y-6">
            {data.academics.map((item, index) => (
              <div 
                key={index} 
                className="border-l-4 border-teal-600 pl-6 pr-4 py-4 transition-all duration-300 hover:bg-gray-700/30 hover:border-teal-400 rounded-r-lg"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className='flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2'>
                  <div>
                    <p className="text-2xl font-bold text-white">{item.level}</p>
                    <p className="text-lg text-teal-300 font-semibold">{item.stream}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className='text-teal-400 font-bold text-xl bg-gray-900/50 px-4 py-1 rounded-full'>
                      {item.score}
                    </span>
                  </div>
                </div>
                <p className="text-lg text-gray-300 mt-2">{item.institute}</p>
                <p className="text-sm text-gray-400 italic mt-1">
                  <span className="text-gray-500">Board/University:</span> {item.board}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortfolioSection>
  );
};

export default EducationSection;