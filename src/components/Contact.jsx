import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-screen-md mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 flex justify-center items-center">
          <span className="text-blue-500 mr-4 font-mono text-xl">04.</span> What's Next?
        </h2>
        
        <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
  Get In Touch
</h3>
        
        <p className="text-gray-400 mb-10 leading-relaxed">
          I'm currently looking for internship opportunities and open-source collaborations. 
          Whether you have a question about my <span className="text-blue-400">Verilog</span> projects, 
          full-stack work, or just want to say hi, my inbox is always open!
        </p>

        <a 
          href="mailto:tanyamishraota@gmail.com" 
          className="inline-block border-2 border-blue-600 text-blue-500 hover:bg-blue-600 hover:text-white px-10 py-4 rounded-lg font-bold transition-all duration-300"
        >
          Say Hello
        </a>

        <div className="mt-20 flex justify-center space-x-8 text-gray-500">
          <a href="https://github.com/tanyaMishra" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors">GitHub</a>
          <a href="https://linkedin.com/in/tanyaMishra" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors">LinkedIn</a>
        </div>
      </div>

      <footer className="mt-24 text-center text-gray-600 font-mono text-sm">
        <p>Built with React & Tailwind CSS</p>
        <p className="mt-2">Tanya Mishra &copy; 2026</p>
      </footer>
    </section>
  );
};

export default Contact;