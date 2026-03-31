import React from 'react';
import profileImg from '../assets/profile.jpg';

const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center text-gray-900 dark:text-white">
          <span className="text-blue-600 dark:text-blue-500 mr-4">01.</span> About Me
          <div className="h-[1px] bg-gray-300 dark:bg-gray-700 ml-6 flex-grow max-w-md"></div>
        </h2>

        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Photograph Container */}
          <div className="relative group max-w-[300px] mx-auto md:mx-0">
            {/* Soft Glow Effect */}
            <div className="absolute -inset-1 bg-blue-500 rounded-lg blur opacity-10 dark:opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            
            <div className="relative">
              {/* Updated Image: Removed grayscale classes */}
              <img 
                src={profileImg} 
                alt="Tanya Mishra" 
                className="rounded-lg transition-all duration-500 border-2 border-blue-500/10 dark:border-blue-500/30 object-cover w-full shadow-lg"
              />
              {/* Interactive Blue Frame */}
              <div className="absolute border-2 border-blue-600 dark:border-blue-500 rounded-lg -bottom-4 -right-4 w-full h-full -z-10 group-hover:-bottom-2 group-hover:-right-2 transition-all duration-300"></div>
            </div>
          </div>

          {/* Bio & Academic Highlights */}
          <div className="md:col-span-2 space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              I am an <span className="text-gray-900 dark:text-white font-medium">Electronics and Communication Engineering</span> student at 
              <span className="text-gray-900 dark:text-white font-medium"> IIIT Kalyani</span>. I specialize in bridging the gap between hardware 
              efficiency and modern web performance.
            </p>
            
            {/* Education Card showing 8.95 CGPA */}
            <div className="bg-white dark:bg-gray-800/50 p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
              <h3 className="text-gray-900 dark:text-white font-semibold mb-2">Education</h3>
              <p className="text-blue-600 dark:text-blue-400">B.Tech in ECE (2024 - 2028) </p>
              <p className="text-sm font-medium">Current CGPA: 8.95</p>
            </div>

            {/* List of Contributions */}
            <div className="space-y-4">
              <h3 className="text-gray-900 dark:text-white font-mono text-sm uppercase tracking-widest">Key Milestones</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <li className="flex items-center gap-2"><span className="text-blue-600 dark:text-blue-500">▹</span> GSSOC 2025 Contributor </li>
                <li className="flex items-center gap-2"><span className="text-blue-600 dark:text-blue-500">▹</span> Open Source Connect India Contributor</li>
                <li className="flex items-center gap-2"><span className="text-blue-600 dark:text-blue-500">▹</span> Aperture 2.0 Contributor</li>
                <li className="flex items-center gap-2"><span className="text-blue-600 dark:text-blue-500">▹</span> Full-Stack Developer </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;