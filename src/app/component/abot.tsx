"use client";
import { Code2, Smartphone, Server } from "lucide-react";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative h-[50vh] flex items-center overflow-hidden text-gray-300 px-8 md:px-16"
    >
      {/* Background from InvestorsSection */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#112240] via-[#112240] to-[#112240]" />
      
      {/* Grid overlay from InvestorsSection */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
        {/* Left Column - Services */}
        <div className="flex flex-col ml-30 space-y-6 relative">
          <div className="absolute left-[-2rem] top-0 bottom-0 border-l border-gray-700 hidden md:block" />

          <div className="flex items-center gap-4 border border-gray-700 rounded-xl px-6 py-4 hover:border-cyan-400 transition">
            <Code2 className="text-cyan-400" size={28} />
            <span className="font-medium text-white">Website Development</span>
          </div>

          <div className="flex items-center gap-4 border border-gray-700 rounded-xl px-6 py-4 hover:border-cyan-400 transition">
            <Smartphone className="text-cyan-400" size={28} />
            <span className="font-medium text-white">App Development</span>
          </div>

          <div className="flex items-center gap-4 border border-gray-700 rounded-xl px-6 py-4 hover:border-cyan-400 transition">
            <Server className="text-cyan-400" size={28} />
            <span className="font-medium text-white">Website Hosting</span>
          </div>
        </div>

        {/* Right Column - About Me */}
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-3xl font-bold text-white mb-4">WHAT WE DO ?</h2>
          <p className="text-gray-400 mb-10">
            I started my software journey from photography. Through that, I learned to like
            the concept of making things from scratch. Since then, Ive come to software
            development as it fulfills my love for learning and building things.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center md:justify-start gap-12">
            <div>
              <h3 className="text-3xl font-bold text-white">120+</h3>
              <p className="text-sm text-gray-400">Completed Projects</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white">95%</h3>
              <p className="text-sm text-gray-400">Client satisfaction</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white">10+</h3>
              <p className="text-sm text-gray-400">Years of experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;