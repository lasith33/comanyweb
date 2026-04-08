"use client";
import Image from "next/image";

const investorLogos = [
  { src: "/images/google.png", alt: "Google" },
  { src: "/images/mongo.png", alt: "MongoDB" },
  { src: "/images/git.png", alt: "git" },
  { src: "/images/mi.png", alt: "mi" },
  { src: "/images/aws.png", alt: "aws" },
];

const InvestorsSection = () => {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#112240] via-[#112240] to-[#112240]" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          POWERED <span className="text-cyan-400">BY</span>
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 opacity-90">
          {investorLogos.map((logo, index) => {
            const isMongo = logo.alt.toLowerCase().includes("mongo");
            return (
              <div
                key={index}
                className="relative w-44 h-28 bg-white/5 rounded-xl flex items-center justify-center p-4 backdrop-blur-sm hover:bg-white/10 transition"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={isMongo ? 320 : 160}  
                  height={isMongo ? 200 : 80}
                  className={`object-contain ${isMongo ? "max-h-24" : "max-h-20"} w-auto`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InvestorsSection;
