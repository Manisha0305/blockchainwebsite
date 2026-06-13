import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  ArrowRightLeft,
  ShoppingBag,
  Code2,
  Landmark,
  Zap,
  User,
  Store,
} from "lucide-react";
import { Helmet } from "@dr.pogodin/react-helmet";

const GettingStarted = () => {
  const [activeTab, setActiveTab] = useState<"user" | "merchant">("user");

  const userSteps = [
    {
      title: "Set Up Your Wallet",
      desc: "Install a non-custodial wallet to generate cryptographic keys and fully control your digital assets.",
      icon: <Wallet size={24} />,
    },
    {
      title: "Connect to Network",
      desc: "Configure your wallet to connect to the Blockchain blockchain and interact with on-chain data.",
      icon: <Landmark size={24} />,
    },
    {
      title: "Acquire Blockchain",
      desc: "Get Blockchain tokens to pay transaction fees and access decentralized applications.",
      icon: <ArrowRightLeft size={24} />,
    },
    {
      title: "Start Transacting",
      desc: "Send and receive value securely with transparent blockchain verification.",
      icon: <ShoppingBag size={24} />,
    },
  ];

  const merchantSteps = [
    {
      title: "Create Payment Address",
      desc: "Generate a secure wallet address to receive blockchain payments directly.",
      icon: <Store size={24} />,
    },
    {
      title: "Integrate Payments",
      desc: "Use APIs or smart contracts to enable seamless blockchain-based transactions.",
      icon: <Code2 size={24} />,
    },
    {
      title: "Verify Transactions",
      desc: "Track and confirm payments instantly on the public ledger.",
      icon: <Zap size={24} />,
    },
  ];

  const currentSteps = activeTab === "user" ? userSteps : merchantSteps;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white text-slate-900 overflow-hidden">
      <Helmet>
        <title>Getting Started | Blockchain</title>
      </Helmet>

      {/* ===== HERO ===== */}
      <section className="pt-32 pb-24 text-center relative px-6">
        {/* Floating Gradient Blobs */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-blue-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-indigo-200 rounded-full blur-3xl opacity-30"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 relative"
        >
          Start Building with{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Blockchain
          </span>
        </motion.h1>

        <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-12 relative">
          Follow a simple guided path to begin using or accepting Blockchain.
        </p>

        {/* Modern Toggle */}
        <div className="inline-flex bg-white shadow-xl rounded-full p-1 relative">
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`absolute top-1 bottom-1 w-1/2 rounded-full bg-gradient-to-r ${
              activeTab === "user"
                ? "from-blue-600 to-indigo-600 left-1"
                : "from-indigo-600 to-purple-600 right-1"
            }`}
          />

          <button
            onClick={() => setActiveTab("user")}
            className="relative z-10 px-8 py-3 rounded-full font-medium text-black-600"
          >
            <User size={18} className="inline mr-2" />
            Users
          </button>

          <button
            onClick={() => setActiveTab("merchant")}
            className="relative z-10 px-8 py-3 rounded-full font-medium text-slate-400"
          >
            <Store size={18} className="inline mr-2" />
            Merchants
          </button>
        </div>
      </section>

      {/* ===== TIMELINE ===== */}
      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto relative">

          {/* Glowing Line */}
          <div className="absolute left-7 top-0 bottom-0 w-[4px] bg-gradient-to-b from-blue-400 to-indigo-500 rounded-full shadow-lg"></div>

          <AnimatePresence mode="wait">
            {currentSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-20 mb-20"
              >
                {/* Icon Bubble */}
                <div className="absolute left-0 top-2 w-14 h-14 bg-white border-4 border-blue-500 rounded-2xl flex items-center justify-center text-blue-600 shadow-xl">
                  {step.icon}
                </div>

                {/* Glass Card */}
                <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/50 hover:shadow-2xl transition">
                  <div className="text-sm font-semibold text-blue-600 mb-2">
                    STEP {index + 1}
                  </div>

                  <h3 className="text-2xl font-bold mb-4">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ===== CTA ===== */}
      
    </div>
  );
};

export const Route = createFileRoute("/get-start")({
  component: GettingStarted,
});
