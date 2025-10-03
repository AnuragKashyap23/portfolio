import React from 'react';
import PortfolioSection from '../common/PortfolioSection';
import { CertificateIcon, AwardIcon } from '../icons/Icons';

const CertificationsSection = ({ data }) => {
  const imageUrl = "https://placehold.co/1920x1080/1a202c/a855f7?text=Professional+Certifications";

  return (
    <PortfolioSection id="certifications" title="Professional Certifications" imageUrl={imageUrl}>
      <p className="text-lg text-gray-400 text-center mb-12">
        Continuous learning through industry-recognized certifications and professional development courses.
      </p>

      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 border-purple-500 transition-transform duration-500 hover:scale-[1.02]" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-3xl font-bold text-purple-400 mb-8 flex items-center justify-center">
            <CertificateIcon className="mr-3" />
            Earned Certifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.certifications.map((cert, index) => (
              <div 
                key={index} 
                className="flex items-start p-5 bg-gray-700/30 rounded-xl border-l-4 border-purple-500 transition-all duration-300 hover:bg-gray-700/50 hover:border-purple-400 hover:transform hover:-translate-y-1"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <span className="text-purple-400 mr-4 mt-1 flex-shrink-0">
                  <AwardIcon />
                </span>
                <div>
                  <span className="text-lg font-semibold text-white">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortfolioSection>
  );
};

export default CertificationsSection;