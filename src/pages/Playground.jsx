import React, { useState } from 'react';
import { Send, RotateCcw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Playground() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(100);
  const [totalPrompts, setTotalPrompts] = useState(246);
  const [isLoading, setIsLoading] = useState(false);
  const [recentPrompts, setRecentPrompts] = useState([
    { text: 'Tell me a joke.', time: '10:30' },
    { text: 'What is the capital of France?', time: '8:57' },
    { text: 'Summarize the article.', time: '8:22' }
  ]);

  const chartData = [
    { month: 'Jan', time: 80 },
    { month: 'Feb', time: 95 },
    { month: 'Mar', time: 120 },
    { month: 'Apr', time: 110 },
    { month: 'May', time: 150 },
    { month: 'Jun', time: 160 }
  ];

  const handleSend = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setResponse(`This is a simulated response to: "${prompt}"\n\nIn a real implementation, this would be connected to GPT-4 or another AI model.`);
      setTotalPrompts(prev => prev + 1);
      setIsLoading(false);
    }, 1500);
  };

  const handleRegenerate = () => {
    handleSend();
  };

  const handleAddRecentPrompt = () => {
    if (prompt.trim()) {
      const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      setRecentPrompts([{ text: prompt, time: now }, ...recentPrompts.slice(0, 2)]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Playground</h1>
          <p className="text-slate-400 text-sm sm:text-base">Test and fine-tune your AI models interactively.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 lg:mb-8">
          <div className="bg-slate-800 p-4 sm:p-6 rounded-lg border border-slate-700">
            <p className="text-slate-400 text-xs sm:text-sm mb-1 sm:mb-2">Model Selected</p>
            <p className="text-xl sm:text-3xl font-bold">GPT-4</p>
          </div>
          <div className="bg-slate-800 p-4 sm:p-6 rounded-lg border border-slate-700">
            <p className="text-slate-400 text-xs sm:text-sm mb-1 sm:mb-2">Temperature</p>
            <p className="text-xl sm:text-3xl font-bold">{temperature}</p>
          </div>
          <div className="bg-slate-800 p-4 sm:p-6 rounded-lg border border-slate-700">
            <p className="text-slate-400 text-xs sm:text-sm mb-1 sm:mb-2">Total Prompts</p>
            <p className="text-xl sm:text-3xl font-bold">{totalPrompts}</p>
          </div>
          <div className="bg-slate-800 p-4 sm:p-6 rounded-lg border border-slate-700">
            <p className="text-slate-400 text-xs sm:text-sm mb-1 sm:mb-2">Avg Response Time</p>
            <p className="text-xl sm:text-3xl font-bold">1.2 s</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Column */}
          <div className="space-y-4 sm:space-y-6">
            {/* Prompt Input */}
            <div className="bg-slate-800 p-4 sm:p-6 rounded-lg border border-slate-700">
              <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Prompt Input</h2>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Type your prompt here..."
                className="w-full bg-slate-900 border border-slate-700 rounded p-3 sm:p-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none h-24"
              />
            </div>

            {/* Controls */}
            <div className="bg-slate-800 p-4 sm:p-6 rounded-lg border border-slate-700 space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs sm:text-sm">Model</label>
                <button className="flex items-center gap-2 bg-slate-700 px-3 py-1 rounded hover:bg-slate-600 text-sm">
                  <span>GPT-4</span>
                  <span>▼</span>
                </button>
              </div>

              <div>
                <label className="text-xs sm:text-sm block mb-2">Temperature: {temperature}</label>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-blue-500"
                />
              </div>

              <div>
                <label className="text-xs sm:text-sm block mb-2">Max Tokens</label>
                <input
                  type="number"
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
                />
              </div>

              <button
                onClick={() => {
                  handleSend();
                  handleAddRecentPrompt();
                }}
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white font-semibold py-2 sm:py-2.5 rounded flex items-center justify-center gap-2 transition text-sm sm:text-base"
              >
                <Send size={18} />
                {isLoading ? 'Sending...' : 'Send'}
              </button>
            </div>

            {/* Chart */}
            <div className="bg-slate-800 p-4 sm:p-6 rounded-lg border border-slate-700">
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Prompt Length vs Response Time</h3>
              <ResponsiveContainer width="100%" height={200} className="sm:h-[250px]">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="month" stroke="#94a3b8" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', fontSize: '12px' }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="time" 
                    stroke="#3b82f6" 
                    dot={{ fill: '#3b82f6' }}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4 sm:space-y-6">
            {/* AI Response */}
            <div className="bg-slate-800 p-4 sm:p-6 rounded-lg border border-slate-700">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h2 className="text-base sm:text-lg font-semibold">AI Response</h2>
                <button className="p-1 hover:bg-slate-700 rounded">
                  <RotateCcw size={18} />
                </button>
              </div>
              <div className="bg-slate-900 border border-slate-700 rounded p-3 sm:p-4 h-40 overflow-auto text-slate-300 text-sm">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
                  </div>
                ) : response ? (
                  response
                ) : (
                  <p className="text-slate-500">Response will appear here...</p>
                )}
              </div>
              <button
                onClick={handleRegenerate}
                disabled={!response || isLoading}
                className="w-full mt-3 sm:mt-4 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 text-white py-2 rounded transition text-sm sm:text-base"
              >
                Regenerate
              </button>
            </div>

            {/* Recent Prompts */}
            <div className="bg-slate-800 p-4 sm:p-6 rounded-lg border border-slate-700">
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Recent Prompts</h3>
              <div className="space-y-2 sm:space-y-3">
                {recentPrompts.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 sm:p-3 bg-slate-900 rounded hover:bg-slate-700 cursor-pointer transition">
                    <p className="text-xs sm:text-sm text-slate-300 truncate flex-1">{item.text}</p>
                    <p className="text-xs text-slate-500 ml-2 flex-shrink-0">{item.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}