import React from "react";
import { motion } from "framer-motion";
import {
  Network,
  LineChart,
  RefreshCcw,
  ExternalLink,
} from "lucide-react";

const FeatureSection = () => {
  const networkParams = [
    { label: "Network Type", value: "Layer-2 (L2)" },
    { label: "Chain ID", value: "5577" },
    { label: "Block Time", value: "~5 seconds" },
    { label: "Throughput", value: "65,000+ TPS" },
    { label: "Gas Fee Range", value: "$0.0002 – $0.001" },
    { label: "Security Model", value: "Ethereum-aligned PoS" },
  ];

  const links = [
    {
      label: "Public RPC Endpoint",
      value: "https://rpc.Blockchain.com",
    },
    {
      label: "Blockchain Explorer",
      value: "https://Blockchainscan.com",
    },
  ];

  return (
    <section className="relative py-24 px-6 bg-gradient-to-b from-[#f9fbff] to-white overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-100 blur-[140px] opacity-40 rounded-full " />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-blue-600 font-semibold text-xs tracking-[0.3em] uppercase">
            Network Infrastructure
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Core Protocol Specifications
          </h2>
          <p className="mt-6 text-slate-500 max-w-2xl mx-auto text-sm md:text-base">
            High-performance Layer-2 architecture optimized for scalability,
            cost-efficiency, and enterprise-grade security.
          </p>
        </div>

        {/* Glass Card */}
        <div className="backdrop-blur-xl bg-white/70 border border-slate-200 rounded-[2.5rem] p-5 md:p-14 shadow-[0_30px_60px_rgba(0,0,0,0.06)] mb-20">
          <div className="grid md:grid-cols-1 gap-16">
            {/* Left Column */}
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-8">
                Performance & Consensus
              </h4>

              <div className="space-y-4">
                {networkParams.map((param, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="flex justify-between items-center bg-white rounded-xl px-5 py-4 border border-slate-100 shadow-sm hover:shadow-md transition-all"
                  >
                    <span className="text-sm text-slate-500">
                      {param.label}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {param.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
  {[
    {
      title: "Native Utility Token",
      desc: "Blockchain powers transaction fees, validator incentives, governance, and ecosystem utility across decentralized applications.",
      icon: <RefreshCcw />,
    },
    {
      title: "Wallet & Developer Support",
      desc: "EVM compatible with Solidity, Hardhat, Remix, and Web3 frameworks for seamless deployment.",
      icon: <Network />,
    },
    {
      title: "Transparent On-Chain Data",
      desc: "All transactions and smart contracts are publicly verifiable through the blockchain explorer.",
      icon: <LineChart />,
    },
  ].map((card, i) => (
    <motion.div
      key={i}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="relative group p-8 rounded-3xl bg-gradient-to-br from-blue-10 to-white border border-blue-100   hover:border-blue-600 transition-all duration-300"
    >
      {/* Subtle Blue Glow */}
      <div className="absolute inset-0 rounded-3xl bg-blue-500/5 opacity-0 group-hover:opacity-100 transition pointer-events-none" />

      {/* Icon */}
     <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
          {React.cloneElement(card.icon, { size: 26 })}
        </div>
      </div>

      {/* Title */}
      <h4 className="text-lg font-semibold text-blue-900 mb-3">
        {card.title}
      </h4>

      {/* Description */}
      <p className="text-sm text-blue-700/80 leading-relaxed">
        {card.desc}
      </p>

      {/* Bottom Accent Line */}
      <div className="mt-6 h-[2px] w-12 bg-blue-500 rounded-full group-hover:w-20 transition-all duration-300" />
    </motion.div>
  ))}
</div>

      </div>
    </section>
  );
};

export default FeatureSection;
