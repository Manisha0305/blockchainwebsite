import { createFileRoute } from "@tanstack/react-router";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Zap, 
  Layers, 
  ArrowRight, 
  LineChart,
  Network,
  CheckCircle2
} from "lucide-react";
import { Helmet } from "@dr.pogodin/react-helmet";

const AboutPage = () => {
 const fitnessCriteria = [
  "Individuals who value sovereign ownership of digital assets",
  "Builders creating scalable, censorship-resistant applications",
  "Users demanding near-instant, low-cost global transactions",
  "Organizations seeking programmable and transparent settlement layers",
  "Participants contributing to open, decentralized financial infrastructure"
];
const specs = [
  { label: "Chain ID", val: "5577", icon: <Network /> },
  { label: "Max Throughput", val: "65,000+ TPS", icon: <LineChart /> },
  { label: "Consensus Model", val: "Decentralized Validators", icon: <ShieldCheck /> },
  { label: "Settlement Layer", val: "Ethereum Anchored", icon: <Layers /> },
];


  return (
    <div className="bg-[#FAFCFF] text-slate-900 font-sans ">

      <Helmet>
      {/* Primary Meta Tags */}
      <title>About Blockchain | Decentralized Currency for a Borderless World</title>
      <meta name="title" content="About Blockchain | Decentralized Currency for a Borderless World" />
      <meta 
        name="description" 
        content="Discover Blockchain: A permissionless Layer 2 execution network offering 65,000+ TPS, 5s finality, and ultra-low fees. Secured by decentralized consensus for global peer-to-peer value transfer." 
      />
      <meta name="keywords" content="Blockchain Architecture, Layer 2 Execution, 65000 TPS, Ethereum Settlement, Decentralized Currency, Blockchain Infrastructure, Blockchain Chain ID 5577" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://Blockchain.com/about" />
      <meta property="og:title" content="Blockchain: High-Performance Layer 2 Execution Layer" />
      <meta 
        property="og:description" 
        content="Secured by Ethereum, built for scale. Blockchain provides production-ready parameters with $0.001 average gas fees for a borderless economy." 
      />
      <meta property="og:image" content="https://Blockchain.com/assets/about-og-image.jpg" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content="https://Blockchain.com/about" />
      <meta property="twitter:title" content="Blockchain | 65k+ TPS Capacity & Horizontal Scaling" />
      <meta 
        property="twitter:description" 
        content="Learn how Blockchain inherits security from Ethereum while providing near-instant finality and censorship-resistant transactions." 
      />
      <meta property="twitter:image" content="https://Blockchain.com/assets/about-twitter-card.jpg" />

      {/* Technical Schema / Robots */}
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href="https://Blockchain.com/about" />
    </Helmet>
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-10 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.08)_0%,transparent_70%)]" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8">
           A <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 italic">
High-Performance Digital Settlement Network
</span> <br />
Engineered for Global Scale.

          </h1>
          
          <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-light mb-12">
           Blockchain is an open execution network designed for scalable, borderless value transfer. Built with decentralized validator consensus and cryptographic guarantees, it enables secure digital transactions without centralized intermediaries.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-10 py-5 bg-blue-600 text-white font-bold rounded-2xl shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center gap-2">
              Access the Network <ArrowRight size={18} />
            </button>
            <button className="px-10 py-5 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-all">
              Protocol Documentation
            </button>
          </div>
        </div>
      </section>

      {/* --- NEW SECTION: A PERFECT FIT --- */}
      <section className="relative py-16 px-6 bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
  <div className="max-w-7xl mx-auto relative z-10">
    <div className="flex flex-col lg:flex-row items-center gap-16 bg-white rounded-3xl p-10 shadow-2xl border border-gray-200 relative">

      {/* Left Side */}
      <div className="flex-1 space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 uppercase">
            A Perfect <span className="text-blue-500">Fit</span>
          </h2>
          <div className="h-1 w-20 bg-blue-400 rounded-full animate-pulse" />
        </div>

        <ul className="space-y-5">
          {fitnessCriteria.map((item, idx) => (
            <motion.li
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15 }}
              key={idx}
              className="flex items-start gap-4 group cursor-pointer"
            >
              <div className="mt-1 bg-cyan-50 p-2 rounded-full text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all shadow">
                <CheckCircle2 size={20} />
              </div>
              <span className="text-gray-700 text-lg font-medium leading-snug group-hover:text-gray-900">
                {item}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="pt-6">
          <p className="text-gray-500 italic mb-6">
            Blockchain is open infrastructure. No gatekeepers. No permission required.
          </p>
          <button className="px-10 py-4 bg-blue-500 text-white font-black rounded-2xl uppercase tracking-widest shadow-lg hover:scale-105 transition-transform active:scale-95">
            Connect to Blockchain
          </button>
        </div>
      </div>

      {/* Right Side Chart */}
     <div className="flex-1 relative">
  <div className="relative z-10 bg-white ">
    
    <div className=" flex items-center justify-center overflow-hidden">
      
      <img
        src="https://static.vecteezy.com/system/resources/thumbnails/059/134/017/small/elegant-modern-a-quantum-computer-processing-complex-data-cool-blue-lighting-abstract-art-style-high-quality-png.png"
        alt="Preview"
        className="w-40 md:w-100 object-contain"
      />

    </div>

  </div>
</div>
</div>
  </div>
</section>


      {/* --- ARCHITECTURE STACK SECTION --- */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4">
            Network Layers & Performance
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Designed for reliability, scalability, and global deployment, Blockchain’s architecture delivers speed and security with transparency.
          </p>
        </div>

        {/* Vertical Timeline / Layers */}
        <div className="relative flex flex-col gap-12">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full border-l-2 border-blue-100/40"></div>

          {/* Execution Layer */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start gap-8"
          >
            <div className="flex flex-col items-center lg:items-end w-full lg:w-1/2">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-800 flex items-center justify-center text-white text-2xl shadow-lg">
                <Zap size={28} />
              </div>
            </div>
            <div className="bg-gradient-to-r from-blue-700 to-indigo-900 backdrop-blur-md rounded-3xl p-8 text-white shadow-2xl w-full lg:w-1/2">
              <h3 className="text-2xl sm:text-3xl font-bold mb-2">Execution Layer</h3>
              <p className="text-sm sm:text-base mb-2">
                65,000+ TPS capacity with horizontal scaling architecture.
              </p>
              <span className="text-xs font-black tracking-widest uppercase opacity-70">Layer 02 — Blockchain</span>
            </div>
          </motion.div>

          {/* Settlement Layer */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col lg:flex-row-reverse items-center lg:items-start gap-8"
          >
            <div className="flex flex-col items-center lg:items-start w-full lg:w-1/2">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-400 to-blue-800 flex items-center justify-center text-white text-2xl shadow-lg">
                <ShieldCheck size={28} />
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-lg w-full lg:w-1/2 border border-slate-100">
              <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-slate-900">Ethereum Mainnet</h3>
              <p className="text-sm sm:text-base mb-2 text-slate-600">
                Anchors security and consensus with a decentralized settlement layer.
              </p>
              <span className="text-xs font-black tracking-widest uppercase text-slate-400">Layer 01 — Settlement</span>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div className="bg-blue-50/50 backdrop-blur-md rounded-2xl py-6 border border-blue-600">
            <h4 className="text-3xl font-bold text-blue-700">~5s</h4>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Finality</p>
          </div>
          <div className="bg-blue-50/50 backdrop-blur-md rounded-2xl py-6 border border-blue-600">
            <h4 className="text-3xl font-bold text-blue-700">$0.001</h4>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Avg. Gas Fee</p>
          </div>
          <div className="bg-blue-50/50 backdrop-blur-md rounded-2xl py-6 border border-blue-600">
            <h4 className="text-3xl font-bold text-blue-700">65k+</h4>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">TPS</p>
          </div>
          <div className="bg-blue-50/50 backdrop-blur-md rounded-2xl py-6 border border-blue-600">
            <h4 className="text-3xl font-bold text-blue-700">Layered</h4>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Architecture</p>
          </div>
        </div>
      </div>
    </section>

      {/* --- PARAMETERS GRID --- */}
      <section className="py-24 px-6 bg-[#F8FAFF]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Technical Specifications
          </h2>
          <p className="text-slate-500 text-lg">
            Production-ready parameters for global deployment.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {specs.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="relative bg-white/50 backdrop-blur-md border border-white/30 rounded-3xl p-6 flex flex-col items-center text-center
                         hover:scale-105 transition-transform duration-300"
            >
              {/* Circular Icon with Gradient Ring */}
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-tr from-blue-800 to-blue-500 p-1 mb-4">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-blue-600 text-2xl">
                  {React.cloneElement(stat.icon as React.ReactElement)}
                </div>
              </div>

              {/* Label and Value */}
              <p className="text-xs font-semibold text-slate-500 uppercase mb-1">{stat.label}</p>
              <p className="text-xl sm:text-2xl font-bold text-slate-900">{stat.val}</p>

              {/* Optional animated underline */}
              <motion.div
                className="bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-4"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>

      {/* --- ECOSYSTEM FOOTER --- */}
      {/* <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px]" />
          
          <h2 className="text-4xl font-bold mb-6">Ready to build the future?</h2>
          <p className="text-slate-400 mb-10 text-lg">
            Join the Blockchain ecosystem and deploy your EVM-compatible applications 
            with zero code changes and maximum performance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-slate-100 transition-colors">
              Developer API
            </button>
            <button className="px-8 py-4 bg-white/10 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-colors">
              Read Whitepaper
            </button>
          </div>
        </div>
      </section> */}

    </div>
  );
};

export const Route = createFileRoute('/about')({
  component: AboutPage,
})