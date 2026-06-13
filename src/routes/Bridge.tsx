import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  BrowserProvider,
  JsonRpcProvider,
  Contract,
  MaxUint256,
  parseUnits,
  formatUnits,
} from "ethers";
import { Helmet } from "@dr.pogodin/react-helmet";

const CONFIG = {
  BSC_CHAIN_ID: "0x38",
  Blockchain_CHAIN_ID: "0x15c9",

  BSC_RPC: "https://rpc.ankr.com/bsc",
  Blockchain_RPC: "https://rpc.Blockchain.com",

  BSC_USDT: "0x55d398326f99059fF775485246999027B3197955",
  BSC_LOCKER: "0x2a175815Dc05aE95f12EdAC6E1c78D8d937A516A",
  Blockchain_WUSDT: "0x1487376DFDe5406A56B274d5D65EBb61A39c122d",

  BSC_EXPLORER: "https://bscscan.com",
  Blockchain_EXPLORER: "https://Blockchainscan.com",

  MIN_DEPOSIT: 1,
  MAX_DEPOSIT: 1_000_000,
};

const ERC20_ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function approve(address spender, uint256 amount)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function transfer(address to, uint256 amount)",
];

const LOCKER_ABI = ["function lock(uint256 amount)"];

export const Route = createFileRoute("/Bridge")({
  component: Bridge,
});
function Bridge() {
  const [, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<any>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<string | null>(null);

  const [bscBalance, setBscBalance] = useState("0.00");
  const [wusdtBalance, setWusdtBalance] = useState("0.00");

  const [tab, setTab] = useState("deposit");
  const [amount, setAmount] = useState("");

  const [status, setStatus] = useState({ type: "", msg: "" });

  /* ---------------- CONNECT WALLET ---------------- */

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask");
        return;
      }

      const web3Provider = new BrowserProvider(window.ethereum);
      await web3Provider.send("eth_requestAccounts", []);

      const signer = await web3Provider.getSigner();
      const address = await signer.getAddress();
      const network = await web3Provider.getNetwork();

      setProvider(web3Provider);
      setSigner(signer);
      setAddress(address);
      setChainId("0x" + network.chainId.toString(16));

      setStatus({ type: "success", msg: "Wallet connected" });
    } catch (err: any) {
      setStatus({
        type: "error",
        msg: err?.shortMessage || err?.message || "Transaction failed",
      });
    }
  };

  const disconnectWallet = () => {
    setProvider(null);
    setSigner(null);
    setAddress(null);
    setChainId(null);
    setStatus({ type: "", msg: "" });
  };

  /* ---------------- BALANCES ---------------- */

  const updateBalances = async () => {
    if (!address) return;
    const bscProvider = new JsonRpcProvider(CONFIG.BSC_RPC);
    const BlockchainProvider = new JsonRpcProvider(CONFIG.Blockchain_RPC);

    const usdt = new Contract(CONFIG.BSC_USDT, ERC20_ABI, bscProvider);
    const wusdt = new Contract(CONFIG.Blockchain_WUSDT, ERC20_ABI, BlockchainProvider);

    const bscBal = await usdt.balanceOf(address);
    const wusdtBal = await wusdt.balanceOf(address);
    setBscBalance(Number(formatUnits(bscBal, 6)).toFixed(4));
    setWusdtBalance(Number(formatUnits(wusdtBal, 6)).toFixed(4));
  };

  useEffect(() => {
    if (address) {
      updateBalances();
      const interval = setInterval(updateBalances, 30000);
      return () => clearInterval(interval);
    }
  }, [address]);

  /* ---------------- NETWORK ---------------- */

  const switchNetwork = async (target: any) => {
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: target }],
      });
    } catch (err: any) {
      setStatus({
        type: "error",
        msg: err?.shortMessage || err?.message || "Transaction failed",
      });
    }
  };


  /* ---------------- DEPOSIT ---------------- */

  const deposit = async () => {
    try {
      if (chainId?.toLowerCase() !== CONFIG.BSC_CHAIN_ID.toLowerCase()) {
        await switchNetwork(CONFIG.BSC_CHAIN_ID);
        return;
      }

      const value = parseUnits(amount, 6);

      const usdt = new Contract(CONFIG.BSC_USDT, ERC20_ABI, signer);
      const locker = new Contract(CONFIG.BSC_LOCKER, LOCKER_ABI, signer);

      const allowance = await usdt.allowance(address, CONFIG.BSC_LOCKER);

      if (allowance < value) {
        const tx = await usdt.approve(CONFIG.BSC_LOCKER, MaxUint256);
        await tx.wait();
      }

      const lockTx = await locker.lock(value);
      await lockTx.wait();

      setStatus({
        type: "success",
        msg: `Deposit successful — wUSDT will arrive shortly`,
      });

      setAmount("");
      updateBalances();
    } catch (err: any) {
      setStatus({
        type: "error",
        msg: err?.shortMessage || err?.message || "Transaction failed",
      });
    }

    if (!amount || Number(amount) < CONFIG.MIN_DEPOSIT) {
      setStatus({
        type: "error",
        msg: `Minimum deposit is ${CONFIG.MIN_DEPOSIT} USDT`,
      });
      return;
    }
  };

  const addToken = async (token: any) => {
    await window.ethereum.request({
      method: "wallet_watchAsset",
      params: {
        type: "ERC20",
        options: token,
      },
    });
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-3 sm:px-4 md:px-6 py-6">

      <Helmet>
      {/* Primary Meta Tags */}
      <title>Blockchain Bridge</title>
      <meta name="title" content="wUSDT Bridge | Transfer USDT between BSC and Blockchain Network" />
      <meta 
        name="description" 
        content="Seamlessly bridge your USDT from BNB Smart Chain (BSC) to Blockchain Network. Securely lock assets on BSC to receive wUSDT on Blockchain with near-instant finality and low fees." 
      />
      <meta name="keywords" content="Blockchain Bridge, wUSDT, BSC to Blockchain, Cross-chain Bridge, USDT Bridge, Layer 2 Bridge, Blockchain Network, Blockchain Interoperability" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="/bridge" />
      <meta property="og:title" content="Blockchain wUSDT Bridge | BSC ⇄ Blockchain" />
      <meta 
        property="og:description" 
        content="The official gateway to the Blockchain ecosystem. Bridge your USDT from BSC to Blockchain Network in minutes. Secure, audited, and decentralized." 
      />
      <meta property="og:image" content="/bridge-og-image.jpg" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content="/bridge" />
      <meta property="twitter:title" content="wUSDT Bridge: Secure Cross-Chain Transfers" />
      <meta 
        property="twitter:description" 
        content="Move your USDT to the fastest L2 network. Experience 65k+ TPS and $0.001 fees by bridging to Blockchain today." 
      />
      <meta property="twitter:image" content="/bridge-twitter-card.jpg" />

      {/* Technical Context */}
      <meta name="bridge-source-chain" content="BSC (Chain ID: 56)" />
      <meta name="bridge-target-chain" content="Blockchain (Chain ID: 5577)" />
      <meta name="bridge-asset" content="USDT/wUSDT" />
    </Helmet>

      <div
  className="
    w-full max-w-[1200px]
    bg-gradient-to-br from-blue-900 via-blue-700 to-purple-700
    rounded-3xl sm:rounded-[3rem] lg:rounded-[4rem]
    p-5 sm:p-8 md:p-12 lg:p-16
     mt-16 sm:mt-8 md:mt-10
  "
>

        {/* Header */}
       <div className="text-center text-white mb-6 sm:mb-8 md:mb-10">
  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold drop-shadow-lg">
    🌉 wUSDT Bridge
  </h1>
  <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-lg opacity-90">
    BSC ⇄ Blockchain
  </p>
</div>


        {!address ? (
          <button
            onClick={connectWallet}
            className="
      w-full py-5 rounded-xl font-semibold text-lg text-white
      bg-gradient-to-r from-indigo-500 to-purple-600
      shadow-lg hover:-translate-y-1 hover:shadow-2xl
      transition-all
    "
          >
            🔗 Connect Wallet
          </button>
        ) : (
          <>
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-8 mb-6 shadow-2xl border border-white/20">
              <div className="flex justify-between items-center border-b pb-5 mb-5">
                <span className="font-mono font-semibold bg-slate-100 px-4 py-2 rounded-lg">
                  {address.slice(0, 6)}…{address.slice(-4)}
                </span>

                <button
                  onClick={disconnectWallet}
                  className="text-sm font-semibold text-red-600 hover:underline"
                >
                  Disconnect
                </button>
              </div>

              {/* Balances */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 rounded-xl text-center border bg-gradient-to-br from-indigo-50 to-purple-50 hover:-translate-y-1 transition">
                  <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">
                    BSC USDT
                  </div>
                  <div className="text-2xl font-bold text-indigo-600">
                    {bscBalance}
                  </div>
                </div>

                <div className="p-6 rounded-xl text-center border bg-gradient-to-br from-indigo-50 to-purple-50 hover:-translate-y-1 transition">
                  <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">
                    Blockchain wUSDT
                  </div>
                  <div className="text-2xl font-bold text-indigo-600">
                    {wusdtBalance}
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/95 rounded-2xl p-8 shadow-2xl border">
              <div className="flex gap-3 bg-slate-100 p-2 rounded-xl mb-6">
                {["deposit", "withdraw"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`
          flex-1 py-3 rounded-lg font-semibold transition
          ${
            tab === t
              ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow"
              : "text-slate-600 hover:bg-indigo-100"
          }
        `}
                  >
                    {t === "deposit" ? "Deposit" : "Withdraw"}
                  </button>
                ))}
              </div>

              {tab === "deposit" && (
                <>
                  <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Amount"
                    className="
        w-full mb-5 px-5 py-4 text-lg font-semibold
        border-2 rounded-xl outline-none
        focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200
      "
                  />

                  <button
                    onClick={deposit}
                    className="
        w-full py-5 text-xl font-bold text-white rounded-xl
        bg-gradient-to-r from-indigo-500 to-purple-600
        shadow-lg hover:-translate-y-1 hover:shadow-2xl
        transition-all
      "
                  >
                    Deposit to Blockchain
                  </button>
                </>
              )}
              {status.msg && (
                <div
                  className={`
      mt-6 p-5 rounded-xl text-sm font-medium
      ${status.type === "success" && "bg-green-100 text-green-800 border border-green-400"}
      ${status.type === "error" && "bg-red-100 text-red-800 border border-red-400"}
      ${status.type === "info" && "bg-blue-100 text-blue-800 border border-blue-400"}
    `}
                >
                  {status.msg}
                </div>
              )}
            </div>{" "}
            {/* card */}
          </>
        )}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <button
            onClick={() =>
              addToken({
                address: CONFIG.BSC_USDT,
                symbol: "USDT",
                decimals: 6,
              })
            }
            className="p-4 rounded-xl bg-white shadow hover:scale-105 transition"
          >
            Add BSC USDT
          </button>

          <button
            onClick={() =>
              addToken({
                address: CONFIG.Blockchain_WUSDT,
                symbol: "wUSDT",
                decimals: 6,
              })
            }
            className="p-4 rounded-xl bg-white shadow hover:scale-105 transition"
          >
            Add Blockchain wUSDT
          </button>
          
        </div>
        
      </div>{" "}
      {/* max width */}
      {/* ---------------- COMING SOON OVERLAY ---------------- */}
    </div>
  );
}
