import { createFileRoute } from "@tanstack/react-router";
import  { useState, useMemo } from "react";
import { 
  Search, ChevronRight, HelpCircle, Coins,  Zap,  CreditCard, 
  Globe2,
  MessageCircle
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Helmet } from "@dr.pogodin/react-helmet";

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

const faqs = [
  /* ================= GENERAL ================= */
  {
    question: "What is Blockchain (Blockchain)?",
    answer:
      "Blockchain is a decentralized blockchain network designed for peer-to-peer value transfer and on-chain execution. It operates as an open monetary protocol where transactions are validated by a distributed network of nodes rather than a central authority. Blockchain is the native protocol token used for fees, security, and network participation.",
    category: "General",
  },
  {
    question: "Is Blockchain a company or an organization?",
    answer:
      "No. Blockchain is not a company, business entity, or financial institution. It is an open-source blockchain protocol maintained by independent node operators and validators running the network software. No single entity owns or controls Blockchain.",
    category: "General",
  },
  {
    question: "What is the purpose of the Blockchain token?",
    answer:
      "Blockchain is the native blockchain asset used to pay transaction fees, secure the network through validator incentives, and enable participation in protocol-level mechanisms. It functions as a utility token within the Blockchain blockchain ecosystem.",
    category: "General",
  },

  /* ================= TECHNOLOGY ================= */
  {
    question: "How does the Blockchain blockchain work?",
    answer:
      "Blockchain processes transactions through a distributed consensus mechanism operated by validators. Transactions are grouped into blocks, cryptographically verified, and permanently recorded on a public ledger. Once confirmed, data on the blockchain becomes immutable.",
    category: "Technology",
  },
  {
    question: "How are transactions secured?",
    answer:
      "Transactions on Blockchain are secured using public-key cryptography and consensus rules enforced by network validators. Only valid, correctly signed transactions are included in blocks, preventing unauthorized transfers or data manipulation.",
    category: "Technology",
  },
  {
    question: "What are validators and nodes?",
    answer:
      "Validators and nodes are independent participants that run Blockchain’s blockchain software. Validators propose and validate blocks, while nodes verify transactions and maintain copies of the ledger. Their distributed operation ensures security, fault tolerance, and decentralization.",
    category: "Technology",
  },

  /* ================= TOKENOMICS ================= */
  {
    question: "Is the supply of Blockchain limited?",
    answer:
      "Yes. Blockchain has a predefined maximum supply enforced by the protocol rules. This fixed supply model ensures predictable issuance and prevents arbitrary inflation beyond what is defined at the blockchain level.",
    category: "Tokenomics",
  },
  {
    question: "How are transaction fees handled?",
    answer:
      "Transaction fees paid in Blockchain are processed according to protocol rules. Fees may be distributed to validators, burned, or otherwise allocated as defined by the network’s economic model to align incentives and support long-term sustainability.",
    category: "Tokenomics",
  },
  {
    question: "Does holding Blockchain represent ownership or profit rights?",
    answer:
      "No. Holding Blockchain does not grant ownership, equity, dividends, or claims on any organization. Blockchain is a cryptographic utility asset used exclusively within the blockchain protocol.",
    category: "Tokenomics",
  },

  /* ================= USAGE ================= */
  {
    question: "How do users interact with the Blockchain blockchain?",
    answer:
      "Users interact with Blockchain through compatible wallets, applications, or smart-contract interfaces. These tools allow users to send transactions, deploy contracts, and interact with on-chain data without relying on intermediaries.",
    category: "Usage",
  },
  {
    question: "Are blockchain transactions reversible?",
    answer:
      "No. Once a transaction is confirmed on the Blockchain blockchain, it is final and irreversible. Users must carefully verify transaction details before submitting them to the network.",
    category: "Usage",
  },
  {
    question: "Is Blockchain suitable for high-throughput or everyday use?",
    answer:
      "Blockchain is designed to support fast block times and low transaction costs. Actual usage for payments or applications depends on ecosystem adoption, tooling, and individual user requirements.",
    category: "Usage",
  },

  /* ================= ECOSYSTEM ================= */
  {
    question: "Which wallets support Blockchain?",
    answer:
      "Blockchain can be accessed using compatible non-custodial wallets that support the network’s standards. Users should independently verify wallet security, updates, and backup practices before use.",
    category: "Ecosystem",
  },
  {
    question: "How can Blockchain be obtained?",
    answer:
      "Blockchain can be acquired through network participation, decentralized exchanges, or peer-to-peer transfers, depending on ecosystem availability. Access may vary by platform and jurisdiction.",
    category: "Ecosystem",
  },
  {
    question: "Can Blockchain recover lost funds or private keys?",
    answer:
      "No. Blockchain is a decentralized blockchain and does not have access to user funds or private keys. Lost keys or incorrect transactions cannot be recovered. Users are fully responsible for securing their assets.",
    category: "Ecosystem",
  },
];
const [searchQuery, setSearchQuery] = useState("");
const categories = ["All", ...new Set(faqs.map(f => f.category))];

const filteredFaqs = useMemo(() => {
  return faqs
    .filter(f => activeCategory === "All" || f.category === activeCategory)
    .filter(f =>
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );
}, [activeCategory, searchQuery]);



  // const filteredFaqs = useMemo(() => {
  //   return activeCategory === "All" 
  //     ? faqs 
  //     : faqs.filter(f => f.category === activeCategory);
  // }, [activeCategory]);

  return (
  <div className="bg-[#f5f7fb] text-slate-900 font-sans min-h-screen">

    <Helmet>
      <title>FAQ | Blockchain Network Help Center & Documentation</title>
      <meta name="description" content="Find answers to common questions about Blockchain Network. Learn about Blockchain tokenomics, L2 technology, validator consensus, and secure non-custodial wallet usage." />
      <link rel="canonical" href="/faq" />
    </Helmet>

    {/* ================= HEADER ================= */}
    <section className="pt-24 pb-16 px-6 text-center relative">
      <div className="max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6"
        >
          How can we <span className="text-blue-600">help?</span>
        </motion.h1>
        <div className="max-w-md mx-auto relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
          <input
  type="text"
  placeholder="Search for questions, wallets, or exchanges..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  className="w-full pl-12 pr-6 py-4 bg-white shadow-inner rounded-3xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-200 placeholder-slate-400 text-lg transition-all"
/>

        </div>
      </div>
    </section>

    {/* ================= MAIN CONTENT ================= */}
    <section className="px-6 max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
      
      {/* LEFT: Category Sidebar */}
      <aside className="lg:w-64 shrink-0 space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 px-4">Categories</p>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setActiveCategory(cat); setActiveIndex(null); }}
            className={`w-full text-left px-5 py-3 rounded-2xl font-semibold transition-all flex items-center justify-between ${
              activeCategory === cat 
                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg"
                : "bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            {cat}
            <ChevronRight size={16} className={`${activeCategory === cat ? "opacity-100" : "opacity-0 group-hover:opacity-100 transition-opacity"}`} />
          </button>
        ))}
      </aside>

      {/* RIGHT: FAQ Content */}
      <div className="flex-1 space-y-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-5"
          >
            {filteredFaqs.map((faq, i) => (
              <motion.div
                key={i}
                className={`bg-white rounded-3xl p-6 cursor-pointer shadow-md hover:shadow-xl transition-all border border-transparent ${
                  activeIndex === i ? "border-blue-100 shadow-lg" : "hover:border-blue-50"
                }`}
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                layout
              >
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-xl border-2 transition-colors ${
                    activeIndex === i ? "border-blue-600 text-blue-600" : "border-slate-200 text-slate-400"
                  }`}>
                    {faq.category === "Ecosystem" && <Globe2 size={20} />}
                    {faq.category === "Usage" && <CreditCard size={20} />}
                    {faq.category === "Technology" && <Zap size={20} />}
                    {faq.category === "General" && <HelpCircle size={20} />}
                    {faq.category === "Tokenomics" && <Coins size={20} />}
                  </div>
                  <h3 className={`font-bold text-lg flex-1 ${activeIndex === i ? "text-slate-900" : "text-slate-700"}`}>
                    {faq.question}
                  </h3>
                  <motion.div animate={{ rotate: activeIndex === i ? 90 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronRight size={18} className="text-slate-400" />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {activeIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-4"
                    >
                      <div className="text-slate-600 leading-relaxed text-base md:text-lg">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>

    {/* ================= BOTTOM CTA ================= */}
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-[2rem] p-12 text-center shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-100/40 blur-[100px] rounded-full" />
        <h2 className="text-3xl font-bold mb-4 text-slate-900 relative z-10">Still have questions?</h2>
        <p className="text-slate-600 mb-8 relative z-10">Connect with our support team or join the community on Discord.</p>
        <div className="flex flex-wrap justify-center gap-4 relative z-10">
          <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl flex items-center gap-2 hover:bg-blue-700 transition-all">
            <MessageCircle size={18} /> Join Discord
          </button>
          <button className="px-8 py-4 border border-blue-200 text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  </div>
);


};

export const Route = createFileRoute("/faq")({
  component: FAQPage,
});