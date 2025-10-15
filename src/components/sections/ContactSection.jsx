import React from 'react';
import PortfolioSection from '../common/PortfolioSection';
import { MailIcon, PhoneIcon, GitHubIcon, LinkedinIcon, CodeIcon, LeetcodeIcon } from '../icons/Icons';

const ContactSection = ({ data }) => (
  <PortfolioSection id="contact" title="Get In Touch">
    <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-6xl mx-auto border-t-4 border-cyan-500 animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <p className="text-lg text-gray-300 text-center mb-8">
        I'm currently looking for new opportunities. Feel free to connect or drop me a message!
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-center mb-8">
        <div className="flex flex-col items-center p-4 rounded-lg bg-gray-700/50 border border-gray-600 hover:border-cyan-500 transition-colors">
          <MailIcon className="w-8 h-8 text-cyan-400 mb-2" />
          <span className="text-white font-semibold">Email</span>
          <a href={`mailto:${data.contact.email}`} className="text-base sm:text-lg text-cyan-400 transition-colors break-words text-center">
            {data.contact.email}
          </a>
        </div>
        <div className="flex flex-col items-center p-4 rounded-lg bg-gray-700/50 border border-gray-600 hover:border-cyan-500 transition-colors">
          <PhoneIcon className="w-8 h-8 text-cyan-400 mb-2" />
          <span className="text-white font-semibold">Phone</span>
          <span className="text-base sm:text-lg text-cyan-400 transition-colors break-words text-center">
            {data.contact.phone}
          </span>
        </div>
      </div>

      <div className="flex justify-center space-x-8 mt-10">
        <a
          href={data.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          className="text-gray-300 hover:text-cyan-400 transition-all duration-300 transform hover:scale-125"
        >
          <LinkedinIcon className="w-10 h-10" />
        </a>
        <a
          href={data.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          className="text-gray-300 hover:text-cyan-400 transition-all duration-300 transform hover:scale-125"
        >
          <i className="text-4xl fa-brands fa-github"></i>
        </a>
        <a
          href={data.contact.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          title="LeetCode"
          className="text-gray-300 hover:text-cyan-400 transition-all duration-300 transform hover:scale-125"
        >
          <LeetcodeIcon className="w-10 h-10" />
        </a>
      </div>
    </div>
  </PortfolioSection>
);

export default ContactSection;