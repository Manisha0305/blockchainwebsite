import { Helmet } from "@dr.pogodin/react-helmet";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { 
  Zap, 
  Shield, 
  Maximize, 
  Database,
  Layers,
  BarChart3,
  Globe,
  Briefcase
} from "lucide-react";

const BlockchainForBusiness = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">

      <Helmet>
        <title>Blockchain Blockchain Infrastructure | Enterprise Layer 2 Network</title>
        <meta 
          name="description" 
          content="Enterprise-grade Layer 2 blockchain infrastructure delivering sub-second finality, deterministic smart contracts, and ultra-low gas fees for global value transfer." 
        />
        <meta 
          name="keywords" 
          content="Layer 2 Blockchain, Enterprise Crypto Infrastructure, Smart Contracts, Blockchain Settlement, Decentralized Finance Infrastructure, Web3 Business" 
        />
      </Helmet>

      <div className="max-w-7xl mx-auto">

      {/* HERO SECTION */}
      <section className="flex flex-col lg:flex-row min-h-screen lg:min-h-[70vh] border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-white">

  {/* LEFT INFO PANEL */}
  <div className="flex-1 px-6 py-12 sm:px-10 md:px-16 lg:px-20 flex flex-col justify-center gap-12 lg:border-r border-slate-200">
    <div className="space-y-6">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-linear-to-r from-purple-50 to-purple-100 rounded-full text-purple-600 text-[10px] font-black uppercase tracking-widest shadow-sm">
        <Briefcase size={12} /> Layer 2 Blockchain Network
      </div>

      {/* Title */}
      <h1 className="text-[2.2rem] sm:text-[3rem] md:text-[4rem] lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05] uppercase">
        Enterprise <br />
        <span className="text-blue-600 italic bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Blockchain Infrastructure
        </span>
      </h1>

      {/* Description */}
      <p className="text-lg text-slate-600 max-w-md font-medium leading-relaxed">
        A high-throughput Layer 2 blockchain protocol engineered for institutions, 
        enabling trustless settlement, programmable smart contracts, and 
        censorship-resistant global value transfer.
      </p>

      {/* Key Features */}
      <div className="pt-12">
        <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
          Decentralized • Trust-Minimized • Immutable • Cryptographically Secured
        </p>
      </div>
    </div>
  </div>

  {/* NETWORK STATUS CARD */}
  <div className="flex-1 relative bg-gradient-to-tr from-slate-50 to-white px-6 py-10 sm:px-12 md:px-16 flex items-center justify-center overflow-hidden">
    
    {/* Abstract background shapes */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute -top-16 -left-16 w-72 h-72 bg-blue-100/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-100/20 rounded-full blur-2xl animate-pulse-slow"></div>
    </div>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-sm sm:max-w-md bg-white border border-slate-200 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-500"
    >
      {/* Header */}
      <div className="bg-slate-900 p-4 flex justify-between items-center">
        <span className="text-[10px] font-mono text-white/60 uppercase tracking-widest">
          Blockchain Runtime Status
        </span>
        <BarChart3 size={16} className="text-blue-400" />
      </div>

      {/* Stats */}
      <div className="p-8 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase">Block Finality</p>
            <p className="text-4xl font-extrabold text-slate-900 tracking-tight">&lt;1<span className="text-sm">s</span></p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-emerald-500 uppercase">Consensus Model</p>
            <p className="text-xl font-bold">Distributed Validators</p>
          </div>
        </div>

        {/* Gas Fee */}
        <div className="h-20 w-full bg-slate-50 border border-slate-100 rounded flex items-center px-4 justify-between hover:bg-slate-100 transition-colors duration-300">
          <div className="space-y-1">
            <p className="text-[9px] font-black text-slate-400 uppercase">Average Gas Fee</p>
            <p className="text-lg font-black text-blue-600">&lt; $0.01</p>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-slate-100 animate-spin-slow" />
        </div>

        {/* Execution & Data */}
        <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
          <div className="p-3 bg-slate-50 rounded hover:bg-slate-100 transition-colors duration-300">
            <p className="text-[9px] font-black text-slate-400 uppercase">Execution Layer</p>
            <p className="font-bold text-xs">EVM Compatible</p>
          </div>
          <div className="p-3 bg-slate-50 rounded hover:bg-slate-100 transition-colors duration-300">
            <p className="text-[9px] font-black text-slate-400 uppercase">Data Availability</p>
            <p className="font-bold text-xs">On-Chain Verified</p>
          </div>
        </div>
      </div>
    </motion.div>
  </div>
</section>


      {/* CORE BLOCKCHAIN CAPABILITIES */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x border-b border-slate-200">
        {[
          {
            title: "Immutable Ledger",
            icon: <Shield size={20} />,
            desc: "All transactions are permanently recorded on a tamper-resistant distributed ledger."
          },
          {
            title: "Smart Contract Engine",
            icon: <Layers size={20} />,
            desc: "Deploy deterministic, self-executing contracts with transparent logic and auditability."
          },
          {
            title: "Scalable Rollups",
            icon: <Maximize size={20} />,
            desc: "Layer 2 scaling architecture optimized for high TPS without compromising security."
          },
          {
            title: "On-Chain Liquidity",
            icon: <Database size={20} />,
            desc: "Seamless integration with DeFi primitives enabling native liquidity pools."
          }
        ].map((item, i) => (
          <div key={i} className="p-8 sm:p-10 lg:p-12 hover:bg-slate-50 transition-colors group">
            <div className="text-slate-400 mb-6 group-hover:text-blue-600 transition-colors">
              {item.icon}
            </div>
            <h3 className="text-xl font-black uppercase tracking-tighter mb-4">
              {item.title}
            </h3>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* BLOCKCHAIN PERFORMANCE */}
      <section className="py-10 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-black uppercase tracking-widest">
              Blockchain Performance Metrics
            </h2>
            <div className="flex-1 h-[1px] bg-slate-300" />
          </div>

          <div className="space-y-4">
            {[
              { label: "Transaction Finality", Blockchain: "< 1 Second", standard: "10–60 Seconds+" },
              { label: "Gas Cost", Blockchain: "< $0.01", standard: "Variable / Congestion-Based" },
              { label: "Trust Model", Blockchain: "Trustless Consensus", standard: "Centralized Validator" }
            ].map((row, i) => (
              <div key={i} className="bg-white border border-slate-200 p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <span className="text-xs font-black uppercase text-slate-400 w-40">
                  {row.label}
                </span>
                <div className="flex flex-1 items-center justify-between">
                  <span className="font-black text-blue-600 tracking-tight italic">
                    {row.Blockchain}
                  </span>
                  <span className="text-slate-300 font-mono text-xs">
                    {row.standard}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INFO BOXES */}
      <section className="flex flex-col md:flex-row border-b border-slate-200">
        <div className="flex-1 bg-blue-50 px-8 py-12 sm:px-12 sm:py-16 md:px-16 md:py-24 border-b md:border-b-0 md:border-r border-slate-200">
          <Globe size={40} className="text-blue-600 mb-3" />
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-none">
            Decentralized <br />Global Network
          </h2>
          <p className="text-slate-500 font-medium max-w-xs">
            Operates across a distributed validator network with no central authority or geographic dependency.
          </p>
        </div>

        <div className="flex-1 px-8 py-12 sm:px-12 sm:py-16 md:px-16 md:py-24 bg-slate-900 text-white">
          <Zap size={40} className="text-blue-400 mb-3" />
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-none">
            Programmable <br />On-Chain Logic
          </h2>
          <p className="text-white/50 font-medium max-w-xs">
            Build DeFi protocols, tokenized assets, DAO governance systems, and enterprise smart contract workflows.
          </p>
        </div>
      </section>

      </div>
    </div>
  );
};

export const Route = createFileRoute("/business")({
  component: BlockchainForBusiness,
});
