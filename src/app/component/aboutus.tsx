"use client";
import Image from "next/image";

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
        {/* Left Column - Content */}
        <div className="flex flex-col ml-30 space-y-6 relative">
            <h2 className="text-3xl font-bold text-white mb-4">ABOUT US</h2>
          <p className="text-gray-400 mb-10">
            I started my software journey from photography. Through that, I learned to like
            the concept of making things from scratch. Since then, Ive come to software
            development as it fulfills my love for learning and building things.
          </p>

        </div>

        {/* Right Column - Image */}
        <div className="max-w-xl text-center md:text-left">
          <div className="relative w-150 h-150  rounded-xl flex items-center justify-center p-4 ">
            <Image
              src="/images/aboutus.jpg" // Change this to your image path
              alt="What we do"
              width={420}
              height={520}
              className=" rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;