import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, Cpu } from "lucide-react";

const EcosystemRedesign = () => {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* ===== DIAGONAL BACKGROUND PANEL ===== */}
      <div className="absolute inset-0">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 clip-path-diagonal" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24 grid lg:grid-cols-2 gap-16 items-start">
        
        {/* ===== LEFT CONTENT ===== */}
        <motion.div
  initial={{ opacity: 0, x: -40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  className="text-left flex flex-col items-start"
>
  <span className="inline-block mb-6 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold tracking-widest uppercase">
    Blockchain Infrastructure
  </span>

  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-8 text-left">
    Scalable Digital <br />
    <span className="text-blue-600">
      Value Network
    </span>
  </h1>

  <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-xl text-left">
     is a decentralized blockchain protocol enabling secure,
    transparent, and low-cost digital asset transfer. Designed for
    global adoption, it provides infrastructure for smart contracts,
    validators, and decentralized applications.
  </p>

  <Link to="/ecosystem">
    <button className="px-8 py-4 rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition-all flex items-center gap-2 self-start">
      Discover the Ecosystem <ArrowRight size={18} />
    </button>
  </Link>
</motion.div>


        {/* ===== RIGHT SIDE FEATURE STACK ===== */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          {[
            {
              icon: <Cpu size={22} />,
              title: "High Performance",
              desc: "Optimized architecture enabling fast transaction confirmation and network scalability.",
            },
            {
              icon: <ShieldCheck size={22} />,
              title: "Validator Secured",
              desc: "Decentralized validator network ensures integrity through cryptographic consensus.",
            },
            {
              icon: <Globe size={22} />,
              title: "Permissionless Access",
              desc: "Open infrastructure allowing developers and enterprises to build without restrictions.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-white border border-slate-100 shadow-md rounded-2xl p-6 flex gap-5 items-start transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ===== Custom Diagonal Clip ===== */}
      <style>
        {`
          .clip-path-diagonal {
            clip-path: polygon(20% 0, 100% 0, 100% 100%, 0% 100%);
          }
        `}
      </style>
    </section>
  );
};

export default EcosystemRedesign;
