import React, { useState } from 'react';
import { LayoutDashboard, LogIn, Menu, X, Globe, Twitter, Disc as Discord, ExternalLink } from 'lucide-react';
import Dashboard from './components/Dashboard';
import OnboardingFlow from './components/OnboardingFlow';
import AIAssistant from './components/AIAssistant';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMember, setIsMember] = useState(false);

  const handleOnboardingComplete = () => {
    setIsMember(true);
    setCurrentView(AppView.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView(AppView.LANDING)}>
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Plateau Tech DAO</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => setCurrentView(AppView.DASHBOARD)}
                className={`text-sm font-medium transition-colors ${currentView === AppView.DASHBOARD ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Transparency Dashboard
              </button>
              <button 
                onClick={() => setCurrentView(AppView.GOVERNANCE)}
                className={`text-sm font-medium transition-colors ${currentView === AppView.GOVERNANCE ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Governance
              </button>
              <button 
                onClick={() => setCurrentView(AppView.DOCS)}
                className={`text-sm font-medium transition-colors ${currentView === AppView.DOCS ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Docs
              </button>
              
              {!isMember ? (
                 <button 
                 onClick={() => setCurrentView(AppView.ONBOARDING)}
                 className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium text-sm transition-all shadow-md hover:shadow-lg flex items-center gap-2"
               >
                 Join DAO
               </button>
              ) : (
                <div className="bg-green-50 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold border border-green-200 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Member #8392
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-500 hover:text-slate-900">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 p-4 space-y-4">
             <button 
                onClick={() => { setCurrentView(AppView.DASHBOARD); setIsMobileMenuOpen(false); }}
                className="block w-full text-left text-sm font-medium text-slate-700 py-2"
              >
                Dashboard
              </button>
              <button 
                onClick={() => { setCurrentView(AppView.GOVERNANCE); setIsMobileMenuOpen(false); }}
                className="block w-full text-left text-sm font-medium text-slate-700 py-2"
              >
                Governance
              </button>
              <button 
                onClick={() => { setCurrentView(AppView.DOCS); setIsMobileMenuOpen(false); }}
                className="block w-full text-left text-sm font-medium text-slate-700 py-2"
              >
                Docs
              </button>
              <button 
                onClick={() => { setCurrentView(AppView.ONBOARDING); setIsMobileMenuOpen(false); }}
                className="block w-full bg-blue-600 text-white px-4 py-3 rounded-xl font-medium text-center"
              >
                {isMember ? 'My Membership' : 'Join DAO'}
              </button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {currentView === AppView.LANDING && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-16 pb-20 lg:pt-32 lg:pb-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
                        Shape the future of <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Plateau Tech.</span>
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500 mb-10">
                        Join the first decentralized autonomous organization on Base Network dedicated to funding and growing the tech ecosystem in Jos.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button 
                            onClick={() => setCurrentView(AppView.ONBOARDING)}
                            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                        >
                            Become a Member <LogIn className="w-5 h-5" />
                        </button>
                        <button 
                            onClick={() => setCurrentView(AppView.DASHBOARD)}
                            className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-full font-bold text-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
                        >
                            View Treasury <LayoutDashboard className="w-5 h-5" />
                        </button>
                    </div>
                </div>
                
                {/* Background Decoration */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                    <div className="absolute top-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <div className="text-3xl">🗳️</div>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Gasless Voting</h3>
                            <p className="text-slate-500 leading-relaxed">
                                Participate in governance without paying gas fees. Your voice matters, regardless of your wallet balance.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <div className="text-3xl">💰</div>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Transparent Treasury</h3>
                            <p className="text-slate-500 leading-relaxed">
                                All funds are held in a Gnosis Safe on Base. Track every USDC incoming and outgoing in real-time.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <div className="text-3xl">🆔</div>
                            </div>
                            <h3 className="text-xl font-bold mb-3">On-Chain Identity</h3>
                            <p className="text-slate-500 leading-relaxed">
                                Mint your unique Membership NFT. Build your reputation as a contributor to the ecosystem.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
          </div>
        )}

        {currentView === AppView.ONBOARDING && (
          <OnboardingFlow 
            onComplete={handleOnboardingComplete} 
            onCancel={() => setCurrentView(AppView.LANDING)} 
          />
        )}

        {currentView === AppView.DASHBOARD && (
          <Dashboard />
        )}

        {currentView === AppView.GOVERNANCE && (
          <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-900">Governance Portal</h2>
                  <p className="mt-4 text-slate-500">Vote on proposals and shape the future of Plateau Tech DAO.</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
                  <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <span className="text-3xl">⚡️</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Snapshot Space</h3>
                  <p className="text-slate-500 mb-6 max-w-md mx-auto">
                      We use Snapshot for gasless, off-chain signaling. Connect your wallet to cast your vote on active proposals.
                  </p>
                  <button className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-purple-600 hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl cursor-not-allowed opacity-80" disabled>
                      Open Snapshot Space <ExternalLink className="ml-2 w-4 h-4" />
                  </button>
                  <p className="text-xs text-slate-400 mt-4">(Coming soon in Phase 1 Launch)</p>
              </div>
          </div>
        )}

        {currentView === AppView.DOCS && (
          <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-slate-900">Documentation</h2>
                  <p className="mt-4 text-slate-500">Learn about our mission, constitution, and technical architecture.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors cursor-pointer group">
                      <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">📄 Constitution</h3>
                      <p className="text-slate-500 mt-2 text-sm">Read the core principles and rules governing the DAO.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors cursor-pointer group">
                      <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">🛠 Technical Whitepaper</h3>
                      <p className="text-slate-500 mt-2 text-sm">Deep dive into our smart contracts, treasury specs, and Phase 1 roadmap.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors cursor-pointer group">
                      <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">🗳 Voting Guide</h3>
                      <p className="text-slate-500 mt-2 text-sm">Step-by-step instructions on how to mint your ID and cast a vote.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-500 transition-colors cursor-pointer group">
                      <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">🤝 Code of Conduct</h3>
                      <p className="text-slate-500 mt-2 text-sm">Community guidelines for ensuring a safe and inclusive environment.</p>
                  </div>
              </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div className="col-span-1 md:col-span-2">
                    <span className="text-white font-bold text-xl tracking-tight">Plateau Tech DAO</span>
                    <p className="mt-4 text-sm max-w-xs">
                        Empowering the next generation of builders in Plateau State through decentralized governance and transparent funding.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Ecosystem</h4>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <a 
                                href="https://base.org" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="hover:text-white transition-colors block py-1"
                            >
                                Base Network
                            </a>
                        </li>
                        <li>
                            <a 
                                href="https://snapshot.org" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="hover:text-white transition-colors block py-1"
                            >
                                Snapshot
                            </a>
                        </li>
                        <li>
                            <a 
                                href="https://safe.global" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="hover:text-white transition-colors block py-1"
                            >
                                Gnosis Safe
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Connect</h4>
                    <div className="flex space-x-4">
                        <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-white transition-colors"><Discord className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                <p>&copy; 2025 Plateau Tech DAO. Built on Base.</p>
                <div className="flex items-center gap-2 mt-4 md:mt-0">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Systems Operational</span>
                </div>
            </div>
        </div>
      </footer>

      {/* AI Assistant - Always available */}
      <AIAssistant />

    </div>
  );
};

export default App;