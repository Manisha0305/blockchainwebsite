import { Helmet } from "@dr.pogodin/react-helmet";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Shield, Server, ArrowRight,
  Database, Network, Activity,
  Coins, ExternalLink, Lock
} from "lucide-react";

const Layer2Page = () => {
  const bars = [35, 50, 70, 60, 85, 90, 75, 100];
const l2Features = [
  {
    title: "Optimized Execution Environment",
    desc: "Transactions are processed within a high-efficiency execution layer designed for scalability and deterministic performance.",
    icon: <Server className="text-white" />
  },
  {
    title: "Settlement Anchoring",
    desc: "State transitions are periodically committed to the base settlement layer to preserve verifiability and trust minimization.",
    icon: <Database className="text-white" />
  },
  {
    title: "Consensus Integrity",
    desc: "Validator coordination and cryptographic rules maintain ledger accuracy and enforce protocol-level guarantees.",
    icon: <Shield className="text-white" />
  }
];

const distribution = [
  { category: "Community Incentives", percentage: 35, color: "bg-blue-600" },
  { category: "Public Distribution", percentage: 20, color: "bg-indigo-500" },
  { category: "Core Engineering", percentage: 20, color: "bg-slate-400" },
  { category: "Strategic Ecosystem", percentage: 15, color: "bg-blue-300" },
  { category: "Protocol Treasury", percentage: 10, color: "bg-slate-200" },
];

return (
<div className="bg-white text-slate-900 min-h-screen">

<Helmet>
<title>Blockchain Ecosystem | Layered Digital Settlement Protocol</title>
<meta
  name="description"
  content="Explore the layered architecture of Blockchain, including execution design, validator consensus, native token utility, and long-term ecosystem sustainability."
/>
<link rel="canonical" href="/ecosystem" />
</Helmet>

{/* ================= HERO ================= */}
<section className="relative pt-24 pb-20 px-6 border-b border-slate-100">
<div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">

<div className="flex-1 space-y-6">
<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider">
<Network size={14} /> Execution Protocol
</div>

<h1 className="text-5xl md:text-6xl font-black leading-tight">
Scalable <br />
<span className="text-blue-600">Layered Infrastructure</span>
</h1>

<p className="text-lg text-slate-500 max-w-lg leading-relaxed">
Blockchain operates as a modular digital currency protocol that separates execution
from settlement. This layered design enables high throughput performance
while maintaining cryptographic security and decentralized validation.
</p>

<div className="flex gap-4">
<Link to="/Bridge">
<button className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-all">
Access Network <ArrowRight size={18} />
</button>
</Link>

<Link to="/about">
<button className="px-6 py-3 bg-white border border-slate-200 font-bold rounded-xl hover:bg-slate-50 transition-all">
View Documentation
</button>
</Link>
</div>
</div>

<div className="flex-1 relative">
<div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 relative overflow-hidden">
<div className="space-y-4 relative z-10">

<div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
<span className="text-xs font-bold text-slate-400">SETTLEMENT LAYER</span>
<Shield size={16} className="text-slate-300" />
</div>

<div className="flex justify-center">
<div className="h-12 w-0.5 bg-gradient-to-b from-blue-600 to-transparent" />
</div>

<motion.div
whileHover={{ scale: 1.02 }}
className="p-6 bg-blue-600 rounded-2xl shadow-xl text-white"
>
<div className="flex justify-between items-start mb-4">
<h4 className="font-bold">Execution Layer</h4>
<Activity size={18} className="animate-pulse" />
</div>

<div className="text-xl font-black">High Throughput Processing</div>
<div className="text-[10px] opacity-70 uppercase tracking-widest mt-1">
Deterministic Block Production
</div>
</motion.div>

</div>
</div>
</div>

</div>
</section>

{/* ================= TOKEN ECONOMY ================= */}
<section className="py-24 px-6 bg-slate-900 text-white">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

    {/* Left Side - Product / Monetary Image */}
    
    
    <motion.div
      className="bg-gradient-to-br from-blue-500 to-indigo-600 p-1 rounded-[3rem]"
      // animate={{ y: [0, -10, 0] }} // float up and down
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="bg-slate-900 rounded-[2.8rem] p-10 space-y-6">
        
        {/* Header */}
        <motion.div
          className="text-sm font-bold uppercase tracking-wide text-blue-400"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Protocol Metrics
        </motion.div>

        <motion.div
          className="text-3xl font-black text-white"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Monetary Framework
        </motion.div>

        {/* Chart Bars with continuous pulse */}
        <div className="h-40 flex items-end gap-2">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: `${h}%` }}
              animate={{ height: [`${h}%`, `${h + 10}%`, `${h}%`] }} // pulse height
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "mirror",
                delay: i * 0.2,
                ease: "easeInOut"
              }}
              className="flex-1 bg-blue-600/30 border-t-2 border-blue-500 rounded-t-md"
            />
          ))}
        </div>

        {/* Button */}
        <motion.button
          className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-all flex items-center justify-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View Monetary Policy <ExternalLink size={16} />
        </motion.button>
      </div>
    </motion.div>

    {/* Right Side - Content */}
    <div className="space-y-8">

      {/* Section Heading */}
      <h2 className="text-4xl font-black tracking-tight">
        Native Protocol Asset
      </h2>
      <p className="text-slate-400 text-lg">
        Blockchain functions as the native settlement asset of the protocol. It powers execution fees, validator incentives, and long-term ecosystem sustainability without dependence on external tokens.
      </p>

      {/* Feature Cards */}
      <div className="space-y-4">
        {[
          {
            title: "Execution Fees",
            desc: "Used to compensate validators for processing transactions."
          },
          {
            title: "Validator Participation",
            desc: "Supports decentralized consensus and protocol security."
          },
          {
            title: "Economic Sustainability",
            desc: "Enables long-term development and maintenance."
          }
        ].map((item, i) => (
          <div key={i} className="flex gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
            <div className="mt-1 p-2 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Coins className="text-blue-400" size={20} />
            </div>
            <div>
              <h4 className="font-bold text-white">{item.title}</h4>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Monetary Framework Chart */}
      

    </div>
  </div>
</section>


{/* ================= SUPPLY DISTRIBUTION ================= */}
<section className="py-12 px-6">
<div className="max-w-7xl mx-auto bg-white border border-slate-100 rounded-[4rem] p-8 md:p-16 shadow-2xl shadow-blue-900/5">

<div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

<div className="space-y-8">
<h2 className="text-4xl font-black uppercase tracking-tighter">
Token <span className="text-blue-600">Allocation</span>
</h2>

<div className="space-y-6">
{distribution.map((d, i) => (
<div key={i} className="space-y-2">
<div className="flex justify-between text-sm font-bold uppercase tracking-wider">
<span className="text-slate-500">{d.category}</span>
<span className="text-slate-900">{d.percentage}%</span>
</div>

<div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
<motion.div
initial={{ width: 0 }}
whileInView={{ width: `${d.percentage}%` }}
transition={{ duration: 1, delay: i * 0.1 }}
className={`h-full ${d.color}`}
/>
</div>
</div>
))}
</div>
</div>

<div className="relative flex justify-center">
<div className="w-full max-w-sm aspect-square relative flex items-center justify-center">
<motion.div
animate={{ rotate: 360 }}
transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
className="absolute inset-0 border-2 border-dashed border-blue-100 rounded-full"
/>

<div className="flex flex-col items-center text-center">
  {/* Outer Gradient Circle */}
  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-tr from-blue-800 to-blue-500 mb-4">
    {/* Inner White Circle with Icon */}
    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
      <Lock className="text-blue-600 text-2xl" />
    </div>
  </div>

  {/* Title */}
  <h4 className="text-xl font-black text-slate-900">
    Programmatic Issuance
  </h4>

  {/* Subtitle */}
  <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mt-2">
    Deterministic Supply Logic
  </p>
</div>

</div>
</div>

</div>
</div>
</section>

{/* ================= ARCHITECTURE GRID ================= */}
<section className="py-16 px-6 bg-slate-50">
  <div className="max-w-7xl mx-auto">

    {/* Heading and Tags */}
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
      <div className="max-w-xl">
        <h2 className="text-3xl md:text-4xl font-black mb-4 text-slate-900">
          Modular Architecture
        </h2>
        <p className="text-slate-500 font-light">
          The protocol isolates execution, validation, and settlement to achieve
          scalable throughput while preserving decentralization guarantees.
        </p>
      </div>

      <div className="flex gap-3 flex-wrap">
        <div className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full text-xs font-bold text-blue-700 border border-blue-200">
          OPEN PARTICIPATION
        </div>
        <div className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full text-xs font-bold text-blue-700 border border-blue-200">
          CRYPTOGRAPHIC SECURITY
        </div>
      </div>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {l2Features.map((f, i) => (
        <div
          key={i}
          className="group p-8 rounded-3xl border border-slate-100 bg-white/50 backdrop-blur-md hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
        >
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-blue-500 to-indigo-500 text-white group-hover:scale-110 transition-transform duration-300">
            {f.icon}
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-900">{f.title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
        </div>
      ))}
    </div>

  </div>
</section>
</div>
);
};

export const Route = createFileRoute("/ecosystem")({
component: Layer2Page,
});
