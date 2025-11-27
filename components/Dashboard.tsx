import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  AreaChart, Area, CartesianGrid 
} from 'recharts';
import { 
  Users, Wallet, FileText, ExternalLink, ArrowUpRight, 
  CheckCircle, Clock, ShieldCheck 
} from 'lucide-react';
import { MOCK_PROPOSALS, MOCK_TRANSACTIONS, TREASURY_HISTORY, MEMBER_DISTRIBUTION } from '../constants';
import { ProposalStatus } from '../types';

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">Total Members</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">175</h3>
                </div>
                <div className="p-3 bg-blue-50 rounded-xl">
                    <Users className="w-6 h-6 text-blue-600" />
                </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-green-600">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                <span className="font-medium">+12% this week</span>
            </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">Treasury Balance</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">$48,500 <span className="text-lg text-slate-400 font-normal">USDC</span></h3>
                </div>
                <div className="p-3 bg-green-50 rounded-xl">
                    <Wallet className="w-6 h-6 text-green-600" />
                </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 mr-1" />
                Secured by Gnosis Safe (3/5 Multisig)
            </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">Active Proposals</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">1</h3>
                </div>
                <div className="p-3 bg-purple-50 rounded-xl">
                    <FileText className="w-6 h-6 text-purple-600" />
                </div>
            </div>
            <div className="mt-4 w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '70%' }}></div>
            </div>
            <p className="text-xs text-slate-400 mt-2">70% to quorum on current vote</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Treasury Growth */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Treasury History</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREASURY_HISTORY}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="value" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Member Distribution */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Member Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MEMBER_DISTRIBUTION} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis 
                    dataKey="name" 
                    type="category" 
                    axisLine={false} 
                    tickLine={false} 
                    width={100}
                    tick={{fill: '#64748b', fontSize: 12, fontWeight: 500}} 
                />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px'}} />
                <Bar dataKey="value" fill="#3B82F6" radius={[0, 4, 4, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Governance & Transactions Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Governance Proposals */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Governance Proposals</h3>
                <a href="#" className="text-blue-600 text-sm hover:underline flex items-center">
                    View Snapshot <ExternalLink className="w-3 h-3 ml-1" />
                </a>
            </div>
            <div className="divide-y divide-slate-100">
                {MOCK_PROPOSALS.map((prop) => (
                    <div key={prop.id} className="p-6 hover:bg-slate-50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium 
                                ${prop.status === ProposalStatus.ACTIVE ? 'bg-green-100 text-green-700' : 
                                  prop.status === ProposalStatus.PASSED ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-600'}`}>
                                {prop.status}
                            </span>
                            <span className="text-xs text-slate-500">Ends {prop.endDate}</span>
                        </div>
                        <h4 className="font-semibold text-slate-900 text-lg mb-1">{prop.title}</h4>
                        <p className="text-slate-500 text-sm mb-4">{prop.description}</p>
                        
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                            <div className="flex items-center gap-1">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                <span className="font-medium">{(prop.votesFor / (prop.votesFor + prop.votesAgainst || 1) * 100).toFixed(1)}% For</span>
                            </div>
                            <div className="text-slate-300">|</div>
                            <span>{prop.votesFor + prop.votesAgainst} Votes Cast</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800">Safe Transactions</h3>
            </div>
            <div className="divide-y divide-slate-100">
                {MOCK_TRANSACTIONS.map((tx) => (
                    <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'Incoming' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                <ArrowUpRight className={`w-5 h-5 ${tx.type === 'Outgoing' && 'rotate-180'}`} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-900">{tx.description}</p>
                                <p className="text-xs text-slate-500">{tx.date}</p>
                            </div>
                        </div>
                        <div className={`text-sm font-bold ${tx.type === 'Incoming' ? 'text-green-600' : 'text-slate-900'}`}>
                            {tx.type === 'Incoming' ? '+' : '-'}{tx.amount.toLocaleString()} <span className="text-xs font-normal text-slate-500">USDC</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
                <a href="#" className="text-xs text-slate-500 hover:text-blue-600 flex items-center justify-center gap-1">
                    View on BaseScan <ExternalLink className="w-3 h-3" />
                </a>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
