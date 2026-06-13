import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const BlockchainShowcase = () => {
  return (
    <section className="px-6 py-20 bg-gradient-to-br from-blue-100/20 to-indigo-200/20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Rounded Gradient Container */}
        <div className="relative overflow-hidden rounded-3xl px-10 md:px-15 py-10 bg-gradient-to-br from-[#281c91] via-[#1e185f] to-[#1e1e3d]">

          {/* Subtle Glow */}
          <div className="absolute -left-40 top-0 w-[500px] h-[500px] bg-purple-600/30 blur-[180px] opacity-40" />
          <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-indigo-600/30 blur-[160px] opacity-40" />

          <div className="relative grid lg:grid-cols-2 gap-16 items-center">
            
            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Powered by 
              </h2>

              <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-xl">
                 powers the network as the native gas and staking token
                securing the ecosystem and enabling users to access thousands
                of decentralized applications with ultra-low fees and
                lightning-fast finality.
              </p>

              <div className="mt-10">
                <button className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition">
                  Learn More
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
  initial={{ opacity: 0, x: 60 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  className="relative flex justify-center lg:justify-end"
>
  {/* Stars */}
  {[...Array(12)].map((_, i) => (
    <motion.span
      key={i}
      className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_12px_white]"
      style={{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
      }}
      animate={{
        y: [0, -40, 0],
        x: [0, 20, 0],
        opacity: [0.2, 1, 0.2],
      }}
      transition={{
        duration: 4 + Math.random() * 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay: Math.random() * 3,
      }}
    />
  ))}

  {/* Image */}
  <motion.img
    src="https://static.vecteezy.com/system/resources/thumbnails/059/134/017/small/elegant-modern-a-quantum-computer-processing-complex-data-cool-blue-lighting-abstract-art-style-high-quality-png.png"
    alt="Blockchain Token"
    className="relative z-10 w-[280px] md:w-[320px] drop-shadow-[0_60px_120px_rgba(0,0,0,0.7)]"
    // animate={{ y: [0, -15, 0] }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
</motion.div>


          </div>
        </div>
      </div>
    </section>
  );
};

export default BlockchainShowcase;
