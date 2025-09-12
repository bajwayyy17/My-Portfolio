
import React from 'react';
import { User, Code, Github } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <User className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-semibold text-white">Professional Summary</h3>
            </div>
            
            <p className="text-gray-300 leading-relaxed">
              Frontend Web Developer (React & Next.js) with 2 Years of Experience
Frontend web developer with 2 years of experience building responsive and high-performance web applications. Skilled in React.js and Next.js, with strong expertise in designing modern, scalable UIs using Material UI, Bootstrap, and Tailwind CSS. Proficient in integrating RESTful APIs and managing frontend-backend communication to deliver seamless user experiences.
            </p>
            
            <p className="text-gray-300 leading-relaxed">
              Focused on writing clean code and delivering user-centric solutions. Experienced in creating interactive 
              web applications with seamless user experiences and modern development practices.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-slate-700/50 p-4 rounded-lg">
                <h4 className="text-blue-400 font-semibold mb-2">Location</h4>
                <p className="text-gray-300">Rawalpindi, Pakistan</p>
              </div>
              <div className="bg-slate-700/50 p-4 rounded-lg">
                <h4 className="text-blue-400 font-semibold mb-2">Experience</h4>
                <p className="text-gray-300">2+ Years</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-700/30 p-6 rounded-xl border border-slate-600/50">
              <div className="flex items-center space-x-4 mb-4">
                <Code className="text-blue-400" size={24} />
                <h4 className="text-xl font-semibold text-white">Education</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <h5 className="text-blue-400 font-medium">Bachelor of Science in Computer Science</h5>
                  <p className="text-gray-300">PMAS Arid Agriculture University, Rawalpindi</p>
                </div>
                <div>
                  <h5 className="text-blue-400 font-medium">F.Sc (Computer Science)</h5>
                  <p className="text-gray-300">APS ACS</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-700/30 p-6 rounded-xl border border-slate-600/50">
              <div className="flex items-center space-x-4 mb-4">
                <Github className="text-blue-400" size={24} />
                <h4 className="text-xl font-semibold text-white">Portfolio Links</h4>
              </div>
              <div className="space-y-2">
                <a href="https://github.com/musabajwa17" target="_blank" rel="noopener noreferrer" 
                   className="block text-blue-400 hover:text-purple-300 transition-colors">
                  GitHub Profile
                </a>
                <a href="https://www.linkedin.com/in/musa-bajwa-772604380/" target="_blank" rel="noopener noreferrer" 
                   className="block text-blue-400 hover:text-blue-300 transition-colors">
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
