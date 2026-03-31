import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming & Hardware Languages",
      skills: ["Python", "C/C++", "JavaScript", "HTML/CSS", "Verilog HDL", "SystemVerilog"]
    },
    {
      title: "Frameworks & Web Technologies",
      skills: ["React", "Node.js", "Express.js", "Redux", "TailwindCSS", "FastAPI", "Gemini API"]
    },
    {
      title: "EDA & Developer Tools",
      skills: ["Cadence Virtuoso", "LTspice", "Magic VLSI", "Icarus Verilog", "Git", "GitHub", "Vite"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center">
          <span className="text-blue-500 mr-4">02.</span> Skills & Tools
          <div className="h-[1px] bg-gray-700 ml-6 flex-grow max-w-md"></div>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="p-6 bg-gray-800/40 border border-gray-700 rounded-xl hover:border-blue-500/50 transition-colors">
              <h3 className="text-blue-400 font-semibold mb-6 text-lg">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-900 border border-gray-700 text-gray-300 text-sm rounded-md hover:text-white hover:bg-gray-800 transition-all">
                    {skill}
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

export default Skills;