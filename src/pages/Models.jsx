import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { X, Zap, DollarSign, Clock, TrendingUp, Shield, Globe } from 'lucide-react';

const chartData = [
  { month: 'Aug', 'GPT-4': 150, 'Claude 3': 80 },
  { month: 'Jul', 'GPT-4': 3500, 'Claude 3': 200 },
  { month: 'Aug', 'GPT-4': 5200, 'Claude 3': 300 },
  { month: 'Sep', 'GPT-4': 4800, 'Claude 3': 400 },
  { month: 'Oct', 'GPT-4': 9500, 'Claude 3': 4800 },
];

const modelDetails = {
  'GPT-4': {
    provider: 'OpenAI',
    version: 'GPT-4 Turbo',
    contextWindow: '128K tokens',
    type: 'Multimodal (Text + Vision)',
    releaseDate: 'November 2023',
    avgResponseTime: '830ms',
    successRate: '99.2%',
    costPerRequest: '$0.096 / 1K',
    totalSpend: '$9,620',
    monthlyRequests: '12,430',
    capabilities: ['Function Calling', 'Vision', 'JSON Mode', 'Reproducible Outputs'],
    languages: '50+ languages',
    rateLimit: '10K tokens/min',
  },
  'Claude 3': {
    provider: 'Anthropic',
    version: 'Claude 3 Opus',
    contextWindow: '200K tokens',
    type: 'Text Generation',
    releaseDate: 'March 2024',
    avgResponseTime: '710ms',
    successRate: '99.5%',
    costPerRequest: '$0.088 / 1K',
    totalSpend: '$8,848',
    monthlyRequests: '8,250',
    capabilities: ['Extended Context', 'Code Generation', 'Analysis', 'Research'],
    languages: '40+ languages',
    rateLimit: '15K tokens/min',
  },
  'Gemini 1.5': {
    provider: 'Google',
    version: 'Gemini 1.5 Pro',
    contextWindow: '1M tokens',
    type: 'Multimodal (Text + Vision + Audio)',
    releaseDate: 'February 2024',
    avgResponseTime: '580ms',
    successRate: '98.8%',
    costPerRequest: '$0.094 / 1K',
    totalSpend: '$9,367',
    monthlyRequests: '3,120',
    capabilities: ['Massive Context', 'Video Understanding', 'Audio Processing', 'Code Execution'],
    languages: '100+ languages',
    rateLimit: '20K tokens/min',
  },
};

export default function Models() {
  const [selectedModel, setSelectedModel] = useState('All Models');
  const [showModal, setShowModal] = useState(false);
  const [modalModel, setModalModel] = useState(null);

  const modelStats = [
    { name: 'GPT-4', requests: '12,430', avgTime: '830ms', cost: '9,620' },
    { name: 'Claude 3', requests: '8,250', avgTime: '710ms', cost: '8,848' },
    { name: 'Gemini 1.5', requests: '3,120', avgTime: '580ms', cost: '9,367' },
  ];

  const openModal = (modelName) => {
    setModalModel(modelDetails[modelName]);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-8">Models</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Models", value: "3" },
          { label: "Total Requests", value: "29,600" },
          { label: "Avg. Latency", value: "750ms" },
          { label: "Error Rate", value: "1.2%" },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-slate-700/50 rounded-2xl p-6"
          >
            <p className="text-slate-400 text-sm font-medium mb-2">
              {stat.label}
            </p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-slate-700/50 rounded-2xl p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Model Performance</h2>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <option>All Models</option>
            <option>GPT-4</option>
            <option>Claude 3</option>
            <option>Gemini 1.5</option>
          </select>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="GPT-4"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={{ fill: '#8b5cf6', r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="Claude 3"
              stroke="#06b6d4"
              strokeWidth={2}
              dot={{ fill: '#06b6d4', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Model Statistics Table */}
        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-slate-700/50 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-6">Model Statistics</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-slate-400 text-sm border-b border-slate-700">
                  <th className="pb-3 font-semibold">Model</th>
                  <th className="pb-3 font-semibold">Requests</th>
                  <th className="pb-3 font-semibold">Avg Response Time (ms)</th>
                  <th className="pb-3 font-semibold">Cost / 1K Requests</th>
                </tr>
              </thead>
              <tbody>
                {modelStats.map((model, i) => (
                  <tr 
                    key={i} 
                    className="border-b border-slate-700/50 last:border-0 hover:bg-slate-800/30 cursor-pointer transition-colors"
                    onClick={() => openModal(model.name)}
                  >
                    <td className="py-4 font-medium">{model.name}</td>
                    <td className="py-4">{model.requests}</td>
                    <td className="py-4">{model.avgTime}</td>
                    <td className="py-4">{model.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Model Details Card */}
        <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-slate-700/50 rounded-2xl p-6 flex flex-col items-center justify-center">
          <h2 className="text-xl font-bold mb-4">Model Details</h2>
          <p className="text-slate-400 text-sm text-center mb-6">
            Click on any model in the table to view detailed information
          </p>
          <button 
            onClick={() => openModal('GPT-4')}
            className="bg-blue-600 hover:bg-blue-700 rounded-lg px-6 py-3 font-medium transition-all"
          >
            View Sample Details
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && modalModel && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-slate-700">
              <h2 className="text-2xl font-bold">{modalModel.version}</h2>
              <button 
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="text-slate-400 text-sm mb-1">Provider</p>
                  <p className="font-semibold">{modalModel.provider}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="text-slate-400 text-sm mb-1">Type</p>
                  <p className="font-semibold">{modalModel.type}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="text-slate-400 text-sm mb-1">Context Window</p>
                  <p className="font-semibold">{modalModel.contextWindow}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="text-slate-400 text-sm mb-1">Release Date</p>
                  <p className="font-semibold">{modalModel.releaseDate}</p>
                </div>
              </div>

              {/* Performance Metrics */}
              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <TrendingUp size={20} className="text-blue-400" />
                  Performance Metrics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-4">
                    <Clock size={20} className="text-green-400" />
                    <div>
                      <p className="text-slate-400 text-sm">Avg Response Time</p>
                      <p className="font-semibold">{modalModel.avgResponseTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-4">
                    <Shield size={20} className="text-purple-400" />
                    <div>
                      <p className="text-slate-400 text-sm">Success Rate</p>
                      <p className="font-semibold">{modalModel.successRate}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Usage & Cost */}
              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <DollarSign size={20} className="text-green-400" />
                  Usage & Cost
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="text-slate-400 text-sm mb-1">Monthly Requests</p>
                    <p className="font-semibold text-lg">{modalModel.monthlyRequests}</p>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="text-slate-400 text-sm mb-1">Cost per 1K</p>
                    <p className="font-semibold text-lg">{modalModel.costPerRequest}</p>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="text-slate-400 text-sm mb-1">Total Spend</p>
                    <p className="font-semibold text-lg">${modalModel.totalSpend}</p>
                  </div>
                </div>
              </div>

              {/* Capabilities */}
              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Zap size={20} className="text-yellow-400" />
                  Capabilities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {modalModel.capabilities.map((cap, i) => (
                    <span 
                      key={i}
                      className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-500/30"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Details */}
              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Globe size={20} className="text-cyan-400" />
                  Technical Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="text-slate-400 text-sm mb-1">Supported Languages</p>
                    <p className="font-semibold">{modalModel.languages}</p>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="text-slate-400 text-sm mb-1">Rate Limit</p>
                    <p className="font-semibold">{modalModel.rateLimit}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-700 flex justify-end gap-3">
              <button 
                onClick={() => setShowModal(false)}
                className="bg-slate-800 hover:bg-slate-700 px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Close
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-medium transition-colors">
                Export Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}