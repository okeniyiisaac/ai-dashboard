import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from 'recharts';
import { ChevronDown } from 'lucide-react';

export default function Dashboard() {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [timeRange, setTimeRange] = useState('Last 30 Days');

  const requestsData = [
    { month: 'Jan', requests: 12000 },
    { month: 'Feb', requests: 19000 },
    { month: 'Mar', requests: 15000 },
    { month: 'Apr', requests: 22000 },
    { month: 'May', requests: 28000 },
    { month: 'Jun', requests: 35400 },
  ];

  const modelUsageData = [
    { name: 'GPT-4', value: 45 },
    { name: 'Claude', value: 30 },
    { name: 'Gemini', value: 25 },
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4'];

  const topUsersData = [
    { name: 'John', requests: 8200 },
    { name: 'Anna', requests: 6800 },
    { name: 'Michael', requests: 9300 },
    { name: 'Sarah', requests: 7100 },
    { name: 'David', requests: 5900 },
  ];

  return (
    <div className="h-screen bg-slate-950 p-4 sm:p-6 overflow-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-white">
          AI Analytics Dashboard
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Requests', value: '35.4k' },
          { label: 'Active Users', value: '1,234' },
          { label: 'API Cost', value: '$243' },
          { label: 'Uptime', value: '99.9%' },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-slate-900 border border-slate-800 rounded-xl p-4"
          >
            <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
            <p className="text-white text-2xl sm:text-3xl font-bold">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Requests Over Time */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h2 className="text-white text-lg font-semibold mb-2">
            Requests Over Time
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={requestsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Line
                type="monotone"
                dataKey="requests"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Model Usage */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h2 className="text-white text-lg font-semibold mb-2">
            Model Usage
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={modelUsageData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={70}
                dataKey="value"
              >
                {modelUsageData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                wrapperStyle={{
                  fontSize: '12px',
                  color: '#94a3b8',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Top Users */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h2 className="text-white text-lg font-semibold mb-2">Top Users</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={topUsersData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="requests" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Settings */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h2 className="text-white text-lg font-semibold mb-4">Settings</h2>
          <div className="space-y-4">
            {/* Auto Refresh Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">Auto Refresh</span>
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  autoRefresh ? 'bg-blue-600' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    autoRefresh ? 'translate-x-6' : 'translate-x-1'
                  }`}
                ></div>
              </button>
            </div>

            {/* Notifications Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">Notifications</span>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  notifications ? 'bg-blue-600' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    notifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                ></div>
              </button>
            </div>

            {/* Time Range Dropdown */}
            <div>
              <label className="text-sm text-slate-300 block mb-2">
                Time Range
              </label>
              <div className="relative">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 text-slate-300 text-sm rounded-lg border border-slate-700 focus:outline-none focus:border-blue-600 appearance-none"
                >
                  <option>Last 24 Hours</option>
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                  <option>This Year</option>
                </select>
                <ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

