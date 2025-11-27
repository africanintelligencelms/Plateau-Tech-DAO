import React, { useState, useEffect } from 'react';
import { Loader2, CheckCircle2, Wallet, ArrowRight, Smartphone, ShieldCheck } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: () => void;
  onCancel: () => void;
}

enum OnboardingStep {
  WELCOME,
  CONNECT_WALLET,
  SWITCH_CHAIN,
  MINTING,
  SUCCESS,
}

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete, onCancel }) => {
  const [step, setStep] = useState<OnboardingStep>(OnboardingStep.WELCOME);
  const [progress, setProgress] = useState(0);

  // Simulate progress bar for minting
  useEffect(() => {
    if (step === OnboardingStep.MINTING) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStep(OnboardingStep.SUCCESS);
            return 100;
          }
          return prev + 2; // Mint takes about 2.5 seconds
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleConnect = () => {
    // Simulate wallet delay
    setTimeout(() => setStep(OnboardingStep.SWITCH_CHAIN), 800);
  };

  const handleSwitchChain = () => {
    // Simulate network switch
    setTimeout(() => setStep(OnboardingStep.MINTING), 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col relative min-h-[500px]">
        {/* Header */}
        <div className="bg-blue-600 p-6 text-white text-center relative">
          <button 
            onClick={onCancel}
            className="absolute left-4 top-4 text-blue-100 hover:text-white"
          >
            Cancel
          </button>
          <h2 className="text-xl font-bold mt-2">Join Plateau Tech DAO</h2>
          <p className="text-blue-100 text-sm">Phase 1: Jos Tech Fest</p>
        </div>

        {/* Body */}
        <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
          
          {step === OnboardingStep.WELCOME && (
            <div className="space-y-6 animate-fade-in">
              <div className="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                <Smartphone className="w-10 h-10 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-800">Get Your ID</h3>
                <p className="text-slate-500 mt-2">
                  Claim your Tier 3 Membership NFT to unlock voting rights. It's gasless and free.
                </p>
              </div>
              <button
                onClick={() => setStep(OnboardingStep.CONNECT_WALLET)}
                className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                Start Onboarding <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === OnboardingStep.CONNECT_WALLET && (
            <div className="space-y-6 animate-fade-in w-full">
              <div className="mx-auto w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center">
                <Wallet className="w-10 h-10 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">Connect Wallet</h3>
                <p className="text-slate-500 mt-2">Select your preferred wallet provider.</p>
              </div>
              <div className="space-y-3">
                <button
                  onClick={handleConnect}
                  className="w-full py-3 px-4 border border-slate-200 hover:border-blue-500 hover:bg-blue-50 rounded-xl flex items-center justify-between group transition-all"
                >
                  <span className="font-medium text-slate-700">Coinbase Wallet</span>
                  <div className="w-6 h-6 rounded-full bg-blue-500" /> 
                </button>
                <button
                  onClick={handleConnect}
                  className="w-full py-3 px-4 border border-slate-200 hover:border-orange-500 hover:bg-orange-50 rounded-xl flex items-center justify-between group transition-all"
                >
                  <span className="font-medium text-slate-700">MetaMask</span>
                  <div className="w-6 h-6 rounded-full bg-orange-500" /> 
                </button>
              </div>
            </div>
          )}

          {step === OnboardingStep.SWITCH_CHAIN && (
            <div className="space-y-6 animate-fade-in">
              <div className="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center relative">
                <div className="absolute inset-0 border-4 border-blue-200 rounded-full animate-ping opacity-75"></div>
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">B</div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">Switch to Base</h3>
                <p className="text-slate-500 mt-2">
                  We operate on the Base L2 network for low fees and fast transactions.
                </p>
              </div>
              <button
                onClick={handleSwitchChain}
                className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                Switch Network
              </button>
            </div>
          )}

          {step === OnboardingStep.MINTING && (
            <div className="space-y-6 animate-fade-in w-full">
              <div className="mx-auto w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">Minting ID...</h3>
                <p className="text-slate-500 mt-2 text-sm">
                  Interacting with Relayer... <br/> Confirming on Base Mainnet...
                </p>
              </div>
              
              <div className="w-full bg-slate-200 rounded-full h-2.5 dark:bg-slate-200 overflow-hidden">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-xs text-slate-400 font-mono">TxHash: 0x71...3A9f</p>
            </div>
          )}

          {step === OnboardingStep.SUCCESS && (
            <div className="space-y-6 animate-fade-in">
              <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-800">Welcome, Member!</h3>
                <p className="text-slate-500 mt-2">
                  You successfully minted your Tier 3 Membership Token. You can now vote.
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div className="flex items-center gap-3">
                    <ShieldCheck className="w-8 h-8 text-blue-600" />
                    <div className="text-left">
                        <p className="font-bold text-sm text-slate-800">PTD Tier 3 Token</p>
                        <p className="text-xs text-slate-500">ID: #8392 • Non-Transferable</p>
                    </div>
                </div>
              </div>
              <button
                onClick={onComplete}
                className="w-full py-3 px-6 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                Go to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;
