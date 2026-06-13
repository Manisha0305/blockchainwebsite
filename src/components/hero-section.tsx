import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Helmet } from "@dr.pogodin/react-helmet";

const HeroSection = () => {
  const words = [
    "Build Faster.",
    "Scale Smarter.",
    "Deploy Seamlessly.",
  ];

  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let charIndex = 0;

    const typing = setInterval(() => {
      if (charIndex < words[index].length) {
        setDisplayText(words[index].slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typing);
        setTimeout(() => {
          setDisplayText("");
          setIndex((prev) => (prev + 1) % words.length);
        }, 2000);
      }
    }, 70);

    return () => clearInterval(typing);
  }, [index]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white px-6">

      {/* SEO */}
      <Helmet>
        <title> Network | Next Gen Web3 Blockchain</title>
        <meta
          name="description"
          content=" is a high-performance EVM-compatible blockchain powering scalable decentralized applications."
        />
      </Helmet>

      {/* 🔥 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/v1.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-black opacity-90" />

      {/* Moving Glow */}
      <motion.div
        animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[140px]"
      />

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 left-20 text-blue-400 opacity-30"
      >
        <Shield size={60} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-20 right-20 text-indigo-400 opacity-30"
      >
        <Zap size={60} />
      </motion.div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "5px 2px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl text-center mt-10">

        <p className="uppercase tracking-[0.4em] text-blue-400 text-xs mb-6">
          Next Generation Blockchain Infrastructure
        </p>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-tight">
          Powering the Future of Web3
        </h1>

        {/* Typing Animation */}
        <h2 className="text-2xl sm:text-3xl font-semibold text-blue-400 h-10 mb-10">
          {displayText}
          <span className="animate-pulse">|</span>
        </h2>

        <p className="max-w-2xl mx-auto text-gray-300 mb-12 text-lg">
          A high-throughput, low-fee, EVM-compatible blockchain built for
          developers, enterprises, and decentralized ecosystems.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
          <Link to="/about">
            <button
              className="px-10 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 
              hover:scale-105 transition-all shadow-2xl shadow-blue-500/40 font-semibold"
            >
              <span className="flex items-center gap-2">
                Launch on  <ArrowRight size={18} />
              </span>
            </button>
          </Link>

          <Link to="/get-start">
            <button
              className="px-10 py-4 rounded-xl border border-blue-500 
              hover:bg-blue-900/30 transition-all font-semibold"
            >
              Developer Docs
            </button>
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-10 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Shield size={16} /> Secure Consensus
          </div>
          <div className="flex items-center gap-2">
            <Zap size={16} /> Ultra Low Gas Fees
          </div>
          <div className="flex items-center gap-2">
            <Globe size={16} /> Global Ecosystem
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;
