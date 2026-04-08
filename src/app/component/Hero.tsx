"use client";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative h-screen bg-gradient-to-br from-[#0a192f] via-[#112240] to-[#0a192f] overflow-hidden"
    >
      {/* Background Pattern/Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

      <div className="container mx-auto px-4 relative z-10 h-full flex items-center">
        {/* ✅ Adjusted grid — left 2/5, right 3/5 */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 items-center w-full h-full">
          {/* Text Content (Left Side) */}
          <div className="lg:col-span-2 flex flex-col justify-center h-full py-20">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
              IT
              <br />
              <span className="text-cyan-400">Is Most Important</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg">
              Bitcoin is a decentralized digital currency. Bitcoin transactions
              are verified by network nodes through cryptography and recorded in
              a public distributed ledger called a blockchain.
            </p>
            <p className="text-sm text-gray-400 mb-10 max-w-lg">
              Bitcoin is a decentralized digital currency, without a central bank
              or single administrator, that can be sent from user to user on the
              peer-to-peer...
            </p>

            {/* Buttons */}
            <div className="flex space-x-4">
              <button className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300 shadow-lg shadow-cyan-500/30">
                Join our ICO
              </button>
              <button className="bg-transparent border border-cyan-400 text-cyan-400 font-semibold py-3 px-8 rounded-full transition duration-300 hover:bg-cyan-400 hover:text-[#0a192f]">
                Whitepaper
              </button>
            </div>
          </div>

          {/* ✅ Image (Right Side - Now 3/5 width) */}
          <div className="hidden lg:block ml-35 relative w-full h-full lg:col-span-3">
            <Image
              src="/images/image.png"
              alt="Futuristic cryptocurrency interaction"
              fill
              className="object-cover object-left"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#0a192f]/20 to-transparent"></div>
          </div>
        </div>
      </div>

      {/* Floating particles background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full opacity-60 animate-pulse"></div>
        <div
          className="absolute top-1/3 right-1/3 w-1 h-1 bg-cyan-300 rounded-full opacity-40 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-blue-300 rounded-full opacity-50 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>
    </section>
  );
};

export default HeroSection;
