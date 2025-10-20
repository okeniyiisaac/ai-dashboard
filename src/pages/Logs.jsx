import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  AlertCircle,
  CheckCircle,
  XCircle,
  Info,
} from 'lucide-react';

export default function LogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterComponent, setFilterComponent] = useState('All');

  const logs = [
    { date: 'April 20, 2024', time: '14:32:15', component: 'Server', message: 'Error connecting to database', type: 'error', severity: 'critical' },
    { date: 'April 19, 2024', time: '09:45:22', component: 'Server', message: 'New user signed up', type: 'info', severity: 'low' },
    { date: 'April 19, 2024', time: '08:12:45', component: 'Authentication', message: 'User authentication successful', type: 'success', severity: 'low' },
    { date: 'April 19, 2024', time: '07:58:33', component: 'API', message: 'API request completed', type: 'success', severity: 'low' },
    { date: 'April 18, 2024', time: '16:24:11', component: 'API', message: 'API request failed', type: 'error', severity: 'medium' },
    { date: 'April 18, 2024', time: '14:15:52', component: 'Database', message: 'Connection timeout', type: 'warning', severity: 'medium' },
    { date: 'April 17, 2024', time: '11:30:47', component: 'Server', message: 'Service deployed successfully', type: 'success', severity: 'low' },
  ];

  const billingHistory = [
    { date: 'Mar 14, 2024', amount: '$12.99' },
    { date: 'Feb 14, 2024', amount: '$43.49' },
    { date: 'Jan 14, 2024', amount: '$35.00' },
  ];

  const getIcon = (type) => {
    switch (type) {
      case 'error': return <XCircle size={18} className="text-red-400" />;
      case 'success': return <CheckCircle size={18} className="text-green-400" />;
      case 'warning': return <AlertCircle size={18} className="text-yellow-400" />;
      case 'info': return <Info size={18} className="text-blue-400" />;
      default: return null;
    }
  };

  const getRowColor = (type) => {
    switch (type) {
      case 'error': return 'border-l-4 border-red-500/50 hover:bg-red-950/20';
      case 'success': return 'border-l-4 border-green-500/50 hover:bg-green-950/20';
      case 'warning': return 'border-l-4 border-yellow-500/50 hover:bg-yellow-950/20';
      case 'info': return 'border-l-4 border-blue-500/50 hover:bg-blue-950/20';
      default: return 'hover:bg-slate-700/20';
    }
  };

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.component.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesComponent =
      filterComponent === 'All' || log.component === filterComponent;
    return matchesSearch && matchesComponent;
  });

  const components = ['All', 'Server', 'API', 'Authentication', 'Database'];

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-3">Logs</h1>
          <p className="text-slate-400 text-base sm:text-lg">
            View and filter your system logs.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="sm:col-span-2 relative">
            <Search size={20} className="absolute left-4 top-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl pl-12 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition backdrop-blur-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-slate-500 hidden sm:block" />
            <select
              value={filterComponent}
              onChange={(e) => setFilterComponent(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition backdrop-blur-sm"
            >
              {components.map((comp) => (
                <option key={comp} value={comp}>
                  {comp}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Logs Section */}
          <div className="lg:col-span-2">
            {/* Logs Table */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-slate-700/50 bg-slate-900/50">
                      <th className="text-left py-4 px-4 sm:px-6 text-slate-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">Date</th>
                      <th className="text-left py-4 px-4 sm:px-6 text-slate-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">Component</th>
                      <th className="text-left py-4 px-4 sm:px-6 text-slate-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">Message</th>
                      <th className="text-center py-4 px-4 sm:px-6 text-slate-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/30">
                    {filteredLogs.map((log, idx) => (
                      <tr
                        key={idx}
                        className={`transition ${getRowColor(log.type)} bg-slate-800/20 border-slate-700/30`}
                      >
                        <td className="py-4 px-4 sm:px-6 text-slate-300 text-sm">
                          <div>{log.date}</div>
                          <div className="text-xs text-slate-500 mt-1">
                            {log.time}
                          </div>
                        </td>
                        <td className="py-4 px-4 sm:px-6">
                          <span className="bg-slate-700/50 text-slate-300 px-3 py-1 rounded-lg text-xs sm:text-sm font-medium">
                            {log.component}
                          </span>
                        </td>
                        <td className="py-4 px-4 sm:px-6 text-slate-300 text-sm">{log.message}</td>
                        <td className="py-4 px-4 sm:px-6 text-center">
                          <div className="flex items-center justify-center">
                            {getIcon(log.type)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
              <p className="text-slate-400 text-sm">
                Showing {filteredLogs.length} of {logs.length} logs
              </p>
              <div className="flex items-center gap-2">
                <button
                  className="px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-lg text-sm transition disabled:opacity-50"
                  disabled
                >
                  Previous
                </button>
                <span className="text-slate-400 text-sm">Page 1 of 5</span>
                <button className="px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-lg text-sm transition">
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Log Stats */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Log Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-950/20 border border-red-600/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <XCircle size={18} className="text-red-400" />
                    <span className="text-sm">Errors</span>
                  </div>
                  <span className="font-semibold text-red-400">2</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-950/20 border border-yellow-600/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={18} className="text-yellow-400" />
                    <span className="text-sm">Warnings</span>
                  </div>
                  <span className="font-semibold text-yellow-400">1</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-950/20 border border-green-600/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-400" />
                    <span className="text-sm">Successful</span>
                  </div>
                  <span className="font-semibold text-green-400">3</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-950/20 border border-blue-600/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Info size={18} className="text-blue-400" />
                    <span className="text-sm">Information</span>
                  </div>
                  <span className="font-semibold text-blue-400">1</span>
                </div>
              </div>
            </div>

            {/* Export */}
            <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-xl transition shadow-lg flex items-center justify-center gap-2">
              <Download size={18} />
              Export Logs
            </button>

            {/* Billing History */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Billing History</h3>
              <div className="space-y-3">
                {billingHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700/30 hover:border-slate-600/30 transition cursor-pointer"
                  >
                    <span className="text-sm text-slate-300">{item.date}</span>
                    <span className="text-sm font-semibold text-white">
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* System Status */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">System Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">API</span>
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">Database</span>
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">Server</span>
                  <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">Cache</span>
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
