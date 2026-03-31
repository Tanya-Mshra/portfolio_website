import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-screen-xl mx-auto text-center">
        <h2 className="text-blue-500 font-mono mb-4 text-lg animate-pulse">
          &lt;Hello World /&gt; I am
        </h2>
       <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6">
  Tanya Mishra
</h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
  A <span className="text-gray-900 dark:text-white font-semibold">B.Tech ECE Student</span> at IIIT Kalyani, 
  bridging the gap between <span className="text-blue-600 dark:text-blue-400">Digital Logic Design</span> and 
  <span className="text-blue-600 dark:text-blue-400"> Modern Web Scalability</span>.
</p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#projects" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all shadow-lg shadow-blue-500/20">
            View My Work
          </a>
          
          {/* Integrated Resume Download Button */}
          <a 
            href="/resume.pdf" 
            download="Tanya_Mishra_Resume.pdf"
            className="flex items-center gap-2 border border-blue-500 text-blue-500 hover:bg-blue-500/10 px-8 py-3 rounded-lg font-medium transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download CV
          </a>
        </div>
        
        <div className="mt-16 flex justify-center items-center gap-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
           <span className="text-sm font-mono tracking-widest uppercase">React</span>
           <span className="text-sm font-mono tracking-widest uppercase">Verilog</span>
           <span className="text-sm font-mono tracking-widest uppercase">Node.js</span>
           <span className="text-sm font-mono tracking-widest uppercase">MongoDB</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;