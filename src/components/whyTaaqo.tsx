import React from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Clock,
  Coins,
  ShieldCheck,
  Zap,
  TrendingUp,
} from "lucide-react";

const Why = () => {
  const features = [
    {
      icon: <Layers size={22} />,
      title: "Open Financial Infrastructure",
      desc: "Blockchain operates as a globally accessible public blockchain, enabling direct value exchange without centralized clearing houses or gatekeepers.",
      tag: "Infrastructure",
    },
    {
      icon: <ShieldCheck size={22} />,
      title: "Cryptographic Security Model",
      desc: "Network integrity is secured through validator-based consensus and cryptographic proof mechanisms.",
      tag: "Security",
      highlight: true,
    },
    {
      icon: <Coins size={22} />,
      title: "Native Utility Asset",
      desc: "The Blockchain token powers transaction fees, validator rewards, and protocol-level operations.",
      tag: "Token",
    },
    {
      icon: <Clock size={22} />,
      title: "Deterministic Settlement",
      desc: "Transactions finalize according to transparent protocol rules with immutable on-chain settlement.",
      tag: "Finality",
    },
    {
      icon: <Zap size={22} />,
      title: "Borderless Transfers",
      desc: "Value can be transferred globally peer-to-peer without intermediaries.",
      tag: "Payments",
    },
    {
      icon: <TrendingUp size={22} />,
      title: "Community-Governed Evolution",
      desc: "Upgrades and improvements occur through validator and ecosystem consensus.",
      tag: "Governance",
    },
  ];

  const securityStack = [
    {
      label: "02",
      title: "Execution Layer",
      sub: "Processes transactions and smart contract logic.",
      detail: "Scalable transaction processing",
      gradient: "from-blue-600 to-indigo-600",
    },
    {
      label: "01",
      title: "Consensus & Settlement Layer",
      sub: "Maintains immutable ledger state and finality.",
      detail: "Validator-secured consensus",
      gradient: "from-slate-700 to-slate-900",
    },
  ];

  return (
    <section className="relative py-10 px-6 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">

      {/* Animated Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[150px] animate-pulse " />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-200/40 rounded-full blur-[150px] animate-pulse" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="relative bg-white/70 backdrop-blur-xl rounded-[3rem] p-10 md:p-16 border border-slate-100 shadow-2xl shadow-slate-200/40 overflow-hidden">

  {/* Gradient Background Layer */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-black opacity-90 z-0" />

  {/* Grid Pattern Layer */}
  <div
    className="absolute inset-0 opacity-[0.05] z-0"
    style={{
      backgroundImage:
        "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
      backgroundSize: "5px 10px",
    }}
  />

  {/* Content Layer */}
  <div className="relative z-10">

    {/* Header */}
    <div className="text-center mb-16">
      <h3 className="text-3xl font-bold text-white mb-4">
        Multi-Layer Network Architecture
      </h3>
      <p className="text-white text-sm">
        Separation of execution and consensus for scalability & security
      </p>
    </div>

    {/* Stack */}
    <div className="max-w-3xl mx-auto space-y-8">
      {securityStack.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center md:items-center gap-8"
        >
          {/* Icon Box */}
          <div
            className={`w-16 h-16 rounded-[1.5rem] bg-gradient-to-r ${step.gradient} flex items-center justify-center text-white font-bold text-xl shadow-xl`}
          >
            {step.label}
          </div>

          {/* Card */}
          <div className="flex-1 p-6 rounded-3xl bg-white/80 backdrop-blur-md border border-slate-100 hover:shadow-xl hover:shadow-blue-100/40 transition-all duration-300 flex flex-col md:flex-row justify-between gap-4">
            <div>
              <h4 className="text-lg font-bold text-slate-900">
                {step.title}
              </h4>
              <p className="text-sm text-blue-600 font-medium">
                {step.sub}
              </p>
            </div>

            <div className="px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-widest self-start md:self-center">
              {step.detail}
            </div>
          </div>
        </motion.div>
      ))}
    </div>

  </div>
</div>

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mt-24">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Why <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Blockchain</span>?
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            A next-generation blockchain delivering
            <span className="font-semibold text-slate-900"> secure, transparent, decentralized value exchange</span>.
          </p>
        </div>

        {/* FEATURE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10  mt-10">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 200 }}
              className={`relative p-px rounded-4xl ${
                item.highlight
                  ? "bg-linear-to-r from-blue-500 to-indigo-500"
                  : "bg-transparent"
              }`}
            >
              <div className="rounded-4xl p-8 bg-white/80 backdrop-blur-xl border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">

                <div className="flex justify-between items-start mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      item.highlight
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                        : "bg-blue-50 text-blue-600"
                    }`}
                  >
                    {item.icon}
                  </div>

                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* SECURITY STACK */}
        


      </div>
    </section>
  );
};

export default Why;
