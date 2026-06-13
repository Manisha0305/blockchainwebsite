import { Helmet } from "@dr.pogodin/react-helmet";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { 
  Zap, 
  Shield, 
  Maximize, 
  CircleDot, 
  Database,
  Layers,
  Fingerprint
} from "lucide-react";

const BlockchainIndividualsBrutalist = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white">

      <div className="max-w-7xl mx-auto">

      {/* HERO */}
     <section className="flex flex-col lg:flex-row min-h-screen lg:min-h-[70vh] border-b border-slate-200">

      <Helmet>
        <title>Blockchain | Own Your Financial Future</title>
        <meta name="title" content="Blockchain | Own Your Financial Future" />
        <meta 
          name="description" 
          content="Own your assets. Move value instantly. Experience high-performance digital sovereignty with Blockchain — built for individuals, not institutions." 
        />
        <meta name="keywords" content="digital sovereignty, self custody blockchain, peer to peer settlement, high speed crypto, decentralized money" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="/individuals" />
        <meta property="og:title" content="Own Your Financial Future | Blockchain" />
        <meta 
          property="og:description" 
          content="True ownership. Instant settlement. Borderless digital freedom." 
        />
        <meta property="og:image" content="/assets/og-individuals.jpg" />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Digital Freedom Starts Here | Blockchain" />
        <meta property="twitter:description" content="Secure. Fast. Sovereign. Built for individuals who refuse to compromise." />

        <meta name="blockchain-node-status" content="Production" />
        <meta name="network-latency" content="0.4s" />
      </Helmet>

        {/* LEFT */}
        <div className="flex-1 px-6 py-10 sm:px-10 sm:py-14 md:px-14 md:py-16 lg:px-16 lg:py-20 flex flex-col justify-center gap-14 border-b lg:border-b-0 lg:border-r border-slate-200">

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded text-blue-600 text-[10px] font-black uppercase tracking-widest">
              <CircleDot size={12} /> Built For Individuals
            </div>

            <h1 className="text-[3rem] sm:text-[4rem] md:text-[5rem] lg:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.9] uppercase">
              Own Your <br />
              <span className="text-blue-600 italic">Money</span>
            </h1>

            <p className="text-lg text-slate-500 max-w-md font-medium leading-tight">
              Financial systems were built to control access.
              Blockchain was built to remove barriers.
              Experience instant settlement, near-zero fees, and total self-custody —
              without banks, approvals, or intermediaries.
            </p>
          </div>

        </div>

        {/* RIGHT */}
       <div className="flex-1 bg-slate-50 px-4 py-10 sm:px-8 sm:py-14 md:px-14 flex items-center justify-center relative overflow-hidden">

          <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: '24px 24px' }} 
          />

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm sm:max-w-md bg-white border border-slate-200 shadow-2xl rounded-sm overflow-hidden"
          >
            <div className="bg-slate-900 p-4 flex justify-between items-center">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                <div className="w-2 h-2 rounded-full bg-green-500" />
              </div>
              <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">
                Blockchain_Network_Status
              </span>
            </div>

            <div className="p-8 space-y-8">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase">Finality</p>
                  <p className="text-4xl font-black text-slate-900 tracking-tighter">
                    0.4<span className="text-sm">s</span>
                  </p>
                </div>
                <div className="h-12 w-24 bg-blue-50 border-b-2 border-blue-600 flex items-end p-1 gap-1">
                  {[4, 7, 5, 9, 6, 10, 8].map((h, i) => (
                    <div key={i} className="flex-1 bg-blue-600" style={{ height: `${h * 10}%` }} />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase text-slate-500">
                  <span>Network Stability</span>
                  <span>Optimal</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "72%" }}
                    className="h-full bg-slate-900" 
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex gap-4">
                <div className="flex-1 p-3 bg-slate-50 rounded text-center">
                   <p className="text-[9px] font-black text-slate-400 uppercase">Throughput</p>
                   <p className="font-bold">65,000 TPS</p>
                </div>
                <div className="flex-1 p-3 bg-slate-50 rounded text-center">
                   <p className="text-[9px] font-black text-slate-400 uppercase">Average Fee</p>
                   <p className="font-bold">$0.0001</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x border-b border-slate-200">

        {[
          {
            title: "Absolute Ownership",
            icon: <Shield size={20} />,
            desc: "Private keys stay with you. No custodians. No hidden control."
          },
          {
            title: "Borderless Payments",
            icon: <Maximize size={20} />,
            desc: "Send value globally in seconds without banks or geographic restrictions."
          },
          {
            title: "Ultra-Low Fees",
            icon: <Zap size={20} />,
            desc: "Designed for everyday use with negligible transaction costs."
          },
          {
            title: "Open Access",
            icon: <Layers size={20} />,
            desc: "Permissionless participation for anyone, anywhere, at any time."
          },
        ].map((item, i) => (
          <div key={i} className="p-8 sm:p-10 lg:p-12 hover:bg-slate-50 transition-colors">
            <div className="text-slate-400 mb-6">{item.icon}</div>
            <h3 className="text-xl font-black uppercase tracking-tighter mb-4">{item.title}</h3>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* PERFORMANCE */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto space-y-12">

          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-black uppercase tracking-widest">
              Performance That Matters
            </h2>
            <div className="flex-1 h-[1px] bg-slate-300" />
          </div>

          <div className="space-y-4">
            {[
              { label: "Settlement Speed", Blockchain: "0.4 Seconds", standard: "10–60 Seconds" },
              { label: "Transaction Cost", Blockchain: "$0.0001", standard: "$1–$20" },
              { label: "Network Capacity", Blockchain: "65,000 TPS", standard: "15–4,000 TPS" },
            ].map((row, i) => (
              <div key={i} className="bg-white border border-slate-200 p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <span className="text-xs font-black uppercase text-slate-400 w-40">{row.label}</span>
                <div className="flex flex-1 items-center justify-between">
                  <span className="font-black text-blue-600 tracking-tight italic">{row.Blockchain}</span>
                  <span className="text-slate-300 font-mono text-xs">{row.standard}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* INFO */}
     <section className="flex flex-col md:flex-row border-b border-slate-200">

        <div className="flex-1 bg-blue-50 px-8 py-12 sm:px-12 sm:py-16 md:px-16 md:py-24 border-b md:border-b-0 md:border-r border-slate-200">
          <Fingerprint size={40} className="text-blue-600 mb-3" />
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-none">
            Secure By <br />Design.
          </h2>
          <p className="text-slate-500 font-medium max-w-xs">
            Biometric authentication ensures only you can authorize transactions.
            Your private keys remain encrypted and fully under your control.
          </p>
        </div>

       <div className="flex-1 px-8 py-12 sm:px-12 sm:py-16 md:px-16 md:py-24 bg-slate-900 text-white">
          <Database size={40} className="text-blue-400 mb-3" />
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-none">
            Global <br />Liquidity.
          </h2>
          <p className="text-white/50 font-medium max-w-xs">
            Blockchain connects individuals to a borderless financial layer —
            enabling payments, transfers, and digital commerce at global scale.
          </p>
        </div>

      </section>
      </div>
    </div>
  );
};

export const Route = createFileRoute("/individuals")({
  component: BlockchainIndividualsBrutalist,
});
