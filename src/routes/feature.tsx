import { Helmet } from "@dr.pogodin/react-helmet";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Zap,
  Cpu,
  CheckCircle2,
  Code2,
  Coins,
  Users,
  Lock,
  Globe,
} from "lucide-react";

const FeaturesPage = () => {
  const capabilities = [
    {
      title: "Native Settlement Asset",
      desc: "Blockchain operates as a sovereign digital settlement asset enabling peer-to-peer value exchange without custodial dependency.",
      items: [
        "Self-custodied ownership",
        "Transparent public ledger",
        "Permissionless participation",
        "Censorship-resistant transfers",
      ],
      icon: <Coins size={22} className="text-blue-600" />,
    },
    {
      title: "Advanced Cryptographic Integrity",
      desc: "Transactions are secured through public-key cryptography and deterministic validator consensus.",
      items: [
        "Private key authorization",
        "Signature verification",
        "Immutable ledger state",
        "Byzantine fault tolerance",
      ],
      icon: <Lock size={22} className="text-blue-600" />,
    },
    {
      title: "Algorithmic Monetary Framework",
      desc: "Monetary rules and supply mechanics are enforced directly at the protocol layer.",
      items: [
        "Deterministic issuance",
        "Transparent supply logic",
        "Protocol-level governance",
        "Open-source verification",
      ],
      icon: <Code2 size={22} className="text-blue-600" />,
    },
    {
      title: "Borderless Network Access",
      desc: "Anyone can interact with the network globally without institutional approval.",
      items: [
        "Cross-border settlement",
        "No account creation",
        "24/7 uptime",
        "Internet-native infrastructure",
      ],
      icon: <Globe size={22} className="text-blue-600" />,
    },
    {
      title: "Validator-Led Governance",
      desc: "Network evolution is guided by distributed validators and consensus coordination.",
      items: [
        "Distributed validator set",
        "On-chain proposals",
        "Consensus upgrades",
        "No central operator",
      ],
      icon: <Users size={22} className="text-blue-600" />,
    },
    {
      title: "High-Efficiency Settlement",
      desc: "Optimized execution enables predictable confirmation times and scalable throughput.",
      items: [
        "Low-latency blocks",
        "Stable finality",
        "High throughput",
        "Predictable transaction fees",
      ],
      icon: <Zap size={22} className="text-blue-600" />,
    },
  ];

  return (
    <div className="relative bg-gradient-to-b from-white via-blue-50/40 to-white text-slate-900 font-sans overflow-hidden">

      <Helmet>
        <title>Blockchain Network | Protocol Architecture</title>
        <meta
          name="description"
          content="Explore Blockchain’s decentralized settlement architecture, cryptographic security model, validator governance, and scalable execution layer."
        />
      </Helmet>

      {/* ================= HERO ================= */}
      <section className="relative pt-32 pb-20 px-6 text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.12),transparent_70%)]" />

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block mb-6 px-6 py-2 rounded-full
            bg-white border border-blue-100 text-[11px]
            font-bold tracking-[0.3em] uppercase text-blue-600 shadow-sm"
        >
          Protocol Infrastructure
        </motion.span>

        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-8">
          Built for Secure <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Global Digital Settlement
          </span>
        </h1>

        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Blockchain is a decentralized execution network engineered for scalable,
          censorship-resistant value transfer backed by validator consensus
          and cryptographic guarantees.
        </p>
      </section>

      {/* ================= FEATURES GRID ================= */}
      <section className="pb-24 px-6 bg-gray-50">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
    {capabilities.map((cap, i) => (
      <motion.div
        key={i}
        whileHover={{ scale: 1.05, y: -5 }}
        className="relative rounded-3xl overflow-hidden shadow-lg transition-all cursor-pointer"
      >
        {/* Diagonal gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-indigo-100 opacity-80 -skew-y-6 transform origin-top-left"></div>

        {/* Content */}
        <div className="relative p-10 bg-white/90 backdrop-blur-md">
          {/* Icon */}
        
          <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-tr from-blue-800 to-blue-500 p-1 mb-4">
                          <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-blue-600 text-2xl">
                            {cap.icon}
                          </div>
                        </div>

          {/* Title & Description */}
          <h3 className="text-xl font-bold mb-3 text-slate-900">{cap.title}</h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-6">{cap.desc}</p>

          {/* List */}
          <ul className="space-y-2">
            {cap.items.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle2 size={14} className="text-blue-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    ))}
  </div>
</section>


      {/* ================= TOOLING & SECURITY ================= */}
      <section className="py-24 px-6 bg-gradient-to-b from-blue-50/30 to-white">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

    {/* Tooling Card */}
    <div className="p-10 rounded-3xl bg-gradient-to-tr from-blue-100/50 to-white shadow-2xl border border-blue-200 transform transition duration-500 hover:-translate-y-2 hover:shadow-3xl">
      <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
        <Cpu className="text-blue-700 text-2xl" />
      </div>

      <h3 className="text-3xl font-extrabold mb-4 text-blue-900">
        Developer & Validator Tooling
      </h3>

      <p className="text-slate-600 mb-8 max-w-md leading-relaxed">
        Fully compatible with open blockchain tooling standards,
        enabling seamless network integration.
      </p>

      <div className="flex flex-wrap gap-3">
        {[
          "Wallet Integrations",
          "RPC Endpoints",
          "Block Explorers",
          "CLI Interfaces",
          "SDK Libraries",
        ].map((tool) => (
          <span
            key={tool}
            className="px-5 py-2 rounded-full bg-blue-50/70
            border border-blue-200 text-xs font-semibold text-blue-800 hover:bg-blue-100 transition"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>

    {/* Security Card */}
    <div className="p-10 rounded-3xl bg-gradient-to-tr from-white to-blue-50/40 shadow-2xl border border-blue-200 transform transition duration-500 hover:-translate-y-2 hover:shadow-3xl">
      <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
        <Lock className="text-blue-700 text-2xl" />
      </div>

      <h3 className="text-3xl font-extrabold mb-4 text-blue-900">
        Consensus & Economic Security
      </h3>

      <p className="text-slate-600 mb-8 max-w-md leading-relaxed">
        Network integrity is protected through decentralized validation,
        aligned incentives, and deterministic finality.
      </p>

      <div className="grid grid-cols-2 gap-5 text-sm font-medium text-slate-700">
        {[
          "Distributed Validators",
          "Deterministic Finality",
          "Incentive Alignment",
          "Attack Resilience",
        ].map((item) => (
          <div key={item} className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-blue-700" />
            {item}
          </div>
        ))}
      </div>
    </div>

  </div>
</section>
    </div>
  );
};

export const Route = createFileRoute("/feature")({
  component: FeaturesPage,
});
