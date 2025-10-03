import React from 'react';
import PortfolioSection from '../common/PortfolioSection';
import { getSkillIcon } from '../../utils/helpers';

const SkillsSection = ({ data }) => {
  const groupedSkills = data.skills.reduce((acc, skill) => {
    (acc[skill.category] = acc[skill.category] || []).push(skill);
    return acc;
  }, {});

  const imageUrl = "https://placehold.co/1920x1080/1a202c/06b6d4?text=Technical+Matrix";
  const barColorClass = "bg-green-500"; 
  
  return (
    <PortfolioSection id="skills" title="Technical Skills & Proficiencies" imageUrl={imageUrl}>
      <p className="text-lg text-gray-400 text-center mb-12">
        My core competency ratings on a scale of 10, highlighting expertise across the full stack.
      </p>
      {Object.entries(groupedSkills).map(([category, skills]) => (
        <div key={category} className="mb-12">
          <h3 className="text-3xl font-bold text-gray-200 mb-6 border-b border-gray-700 pb-2">{category}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="bg-gray-800 p-5 rounded-xl shadow-2xl transition-all duration-300 border border-gray-700 hover:border-cyan-500 transform hover:-translate-y-1"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <span className={`text-${skill.color}`}>
                      {getSkillIcon(skill.name)}
                    </span>
                    <span className="ml-3 text-xl font-semibold text-white">{skill.name}</span>
                  </div>
                  <span className="text-lg font-bold text-green-500">{skill.rating}/10</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2.5">
                  <div
                    className={`h-2.5 rounded-full ${barColorClass}`}
                    style={{ width: `${skill.rating * 10}%`, transition: 'width 1s ease-out' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </PortfolioSection>
  );
};

export default SkillsSection;