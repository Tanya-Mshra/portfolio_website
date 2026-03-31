import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Verilog Logic Helper",
      description: "A React-based web application leveraging the Gemini API to convert natural language descriptions into synthesizable Verilog code, featuring an interactive code editor.",
      tech: ["React.js", "Gemini API", "Verilog HDL", "Node.js", "Tailwind CSS"],
      github: "https://github.com/Tanya-Mshra/Verilog_logic_helper",
      live: "https://verilog-logic-helper.vercel.app/" // Replace with your actual Vercel URL
    },
   {
  title: "EcoChain AI",
  description: "A sustainable MERN marketplace that uses Gemini 2.5 Flash to instantly audit product materials, assign an Eco-Score, and generate actionable repair/recycle plans.",
  tech: ["React.js", "Node.js", "MongoDB", "Gemini AI", "Tailwind CSS"],
  github: "https://github.com/Tanya-Mshra/echoChain.git", 
  live: "https://echo-chain-gamma.vercel.app/" 
},
{
  title: "Portfolio Website",
  description: "A personal portfolio website showcasing my projects, skills, and development journey as a BTech student.Built with modern web technologies to highlight my work through a clean and responsive UI.",
  tech: ["React.js", "Node.js", "Tailwind CSS"],
  github: "", 
  live: "" 
}
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center text-gray-900 dark:text-white">
          <span className="text-blue-600 dark:text-blue-500 mr-4">02.</span> Featured Projects
          <div className="h-[1px] bg-gray-200 dark:bg-gray-700 ml-6 flex-grow max-w-md"></div>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="flex flex-col bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
                  <div className="flex gap-4 text-gray-600 dark:text-gray-400">
                    {/* GitHub Link Icon */}
                    <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400" title="View Source Code">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
                    </a>
                    {/* Live Link Icon */}
                    {project.live !== "#" && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400" title="View Live Demo">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700/50 flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;