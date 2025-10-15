import React from 'react';
import {
  ReactIcon,
  NodeIcon,
  JavascriptIcon,
  JavaIcon,
  CIcon,
  CppIcon,
  PythonIcon,
  DatabaseIcon,
  GitIcon,
  DockerIcon,
  CodeIcon,
  BlogIcon,
  GymIcon
} from '../components/icons/Icons';

export const getSkillIcon = (name) => {
  switch (name) {
    case 'React.js': 
      return <ReactIcon className="w-6 h-6" />;
    case 'Node.js': 
      return <NodeIcon className="w-6 h-6" />;
    case 'Javascript': 
      return <JavascriptIcon className="w-6 h-6" />;
    case 'Java': 
      return <JavaIcon className="w-6 h-6" />;
    case 'C': 
      return <CIcon className="w-6 h-6" />;
    case 'C++': 
      return <CppIcon className="w-6 h-6" />;
    case 'Python': 
      return <PythonIcon className="w-6 h-6" />;
    case 'Leetcode': 
      return <LeetcodeIcon className="w-6 h-6" />;
    case 'MongoDB':
    case 'MySql': 
      return <DatabaseIcon className="w-6 h-6" />;
    case 'Git': 
      return <GitIcon className="w-6 h-6" />;
    case 'Docker': 
      return <DockerIcon className="w-6 h-6" />;
    default: 
      return <CodeIcon className="w-6 h-6" />;
  }
};

export const getProjectIcon = (iconType) => {
  switch (iconType) {
    case 'blog':
      return <BlogIcon />;
    case 'gym':
      return <GymIcon />;
    default:
      return <CodeIcon />;
  }
};