import React from 'react';
import PortfolioSection from '../common/PortfolioSection';
import { GitHubIcon } from '../icons/Icons';
import { getProjectIcon } from '../../utils/helpers';

const ProjectsSection = ({ data }) => {
  const imageUrl = "https://placehold.co/1920x1080/1a202c/10b981?text=Code+Abstract";

  return (
    <PortfolioSection id="projects" title="Featured Projects" imageUrl={imageUrl}>
      <p className="text-lg text-gray-400 text-center mb-12">
        Showcasing my full-stack development experience in building secure and dynamic web applications.
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {data.projects.map((project, index) => (
          <div
            key={project.id}
            className="bg-gray-800 p-8 rounded-2xl shadow-2xl border-l-4 border-cyan-500 transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-500/50 hover:bg-gray-700/50"
            style={{ animationDelay: `${0.2 + index * 0.2}s` }}
          >
            <div className="flex items-start mb-4">
              <span className="text-4xl text-cyan-400 mr-4 mt-1 flex-shrink-0">
                {getProjectIcon(project.iconType)}
              </span>
              <div>
                <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                <p className="text-sm font-medium text-gray-400 mt-1">{project.platform}</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {project.description}
            </p>
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-gray-700 text-cyan-400 rounded-lg font-medium hover:bg-cyan-600 hover:text-white transition-colors transform hover:translate-x-1"
            >
              <GitHubIcon className="w-5 h-5 mr-2" />
              View Repository
            </a>
          </div>
        ))}
      </div>
    </PortfolioSection>
  );
};

export default ProjectsSection;