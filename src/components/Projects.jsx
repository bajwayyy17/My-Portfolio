
import React from 'react';
import { Github, Code } from 'lucide-react';

const Projects = () => {
const projects = [
  {
    title: "Talent As A Service",
    description: "A full-featured platform for managing and connecting talent with businesses, including job postings, candidate profiles, and communication tools.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    category: "Website",
    links: {
      live: "https://github.com/yourusername/talent-as-a-service"
    }
  },
  {
    title: "FarmDigit Management",
    description: "Web application for farmers to manage crops, track farm activities, and optimize productivity with real-time analytics.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    category: "Website",
    links: {
      live: "https://github.com/yourusername/farmdigit-management"
    }
  },
  {
    title: "Crop ERP",
    description: "Enterprise resource planning system for agriculture businesses to manage inventory, orders, suppliers, and production cycles.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    category: "Website",
    links: {
      live: "https://github.com/yourusername/crop-erp"
    }
  },
  {
    title: "E-Commerce",
    description: "Full-stack e-commerce platform with product catalog, shopping cart, checkout process, and user authentication.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    category: "Website",
    links: {
      live: "https://github.com/yourusername/e-commerce"
    }
  },
  {
    title: "Queue Me Landing",
    description: "Landing page for Queue Me, a service to manage virtual queues and appointments with responsive design and call-to-action features.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    category: "Website",
    links: {
      live: "https://github.com/yourusername/queue-me-landing"
    }
  },
  {
    title: "Price Oye",
    description: "Web application for comparing prices of products across multiple stores, helping users find the best deals in real time.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    category: "Website",
    links: {
      live: "https://github.com/yourusername/price-oye"
    }
  },
  {
    title: "Project Manager",
    description: "Full-featured project management platform for teams to create tasks, assign responsibilities, track progress, and collaborate efficiently.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    category: "Website",
    links: {
      live: "https://github.com/yourusername/project-manager"
    }
  }
];



  const categories = [...new Set(projects.map(project => project.category))];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of the projects I've worked on, showcasing my skills in full-stack development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden hover:border-blue-500/30 transition-all duration-300 group">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Code className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-xs text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  {project.links && (
                    <div className="flex space-x-2">
                      {project.links.live && (
                        <a href={project.links.live} target="_blank" rel="noopener noreferrer" 
                           className="text-gray-400 hover:text-white transition-colors">
                          <Github size={20} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
                
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="text-xs bg-slate-700/50 text-gray-300 px-3 py-1 rounded-full border border-slate-600/50">
                      {tech}
                    </span>
                  ))}
                </div>

                {project.links && (
                  <div className="mt-4 pt-4 border-t border-slate-700/50">
                    <div className="flex space-x-4">
                      {project.links.live && (
                        <a href={project.links.live} target="_blank" rel="noopener noreferrer" 
                           className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium">
                          View Live →
                        </a>
                      )}
                      {project.links.website && (
                        <a href={project.links.website} target="_blank" rel="noopener noreferrer" 
                           className="text-purple-400 hover:text-purple-300 transition-colors text-sm font-medium">
                          Website →
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
