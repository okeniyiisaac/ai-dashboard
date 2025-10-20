import React, { useState } from 'react';
import { ChevronDown, CreditCard, Download, AlertCircle } from 'lucide-react';

export default function BillingPage() {
  const [payments] = useState([
    { date: 'Mar 14, 2024', amount: '$12.99', description: 'API Usage - GPT-4' },
    { date: 'Feb 14, 2024', amount: '$43.49', description: 'API Usage - Monthly Plan' },
    { date: 'Jan 14, 2024', amount: '$35.00', description: 'API Usage - Premium' }
  ]);

  const [billingHistory] = useState([
    { month: 'Dec', date: 'N4:15', description: 'Teamya joke.', amount: '$12.99' },
    { month: 'Nov', date: 'N3:42', description: 'API requests', amount: '$18.50' },
    { month: 'Oct', date: 'N2:08', description: 'Premium support', amount: '$9.99' }
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-semibold mb-3 ">Billing</h1>
          <p className="text-slate-400 text-lg">View and manage your billing information.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap- mb-12">
          <div className="bg-gradient-to-br w-60 from-slate-800 to-slate-800/50 p-8 rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition backdrop-blur-sm">
            <p className="text-slate-400 text-sm font-medium mb-3 uppercase tracking-wider">Total Amount</p>
            <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">1234</p>
          </div>
          <div className="bg-gradient-to-br w-60 from-slate-800 to-slate-800/50 p-8 rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition backdrop-blur-sm">
            <p className="text-slate-400 text-sm font-medium mb-3 uppercase tracking-wider">Current Balance</p>
            <p className="text-3xl font-bold text-green-400">$54.56</p>
          </div>
          <div className="bg-gradient-to-br w-60 from-slate-800 to-slate-800/50 p-8 rounded-2xl border border-slate-700/50 hover:border-slate-600/50 transition backdrop-blur-sm">
            <p className="text-slate-400 text-sm font-medium mb-3 uppercase tracking-wider">Active Subscriptions</p>
            <p className="text-3xl font-bold text-cyan-400">2</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="col-span-2 space-y-8">
            {/* Payment Method */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">Payment Method</h2>
                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition">Update</button>
              </div>
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 mb-4 shadow-lg">
                <div className="flex items-center justify-between mb-8">
                  <CreditCard size={32} />
                  <span className="text-sm text-blue-100">VISA</span>
                </div>
                <div className="text-2xl tracking-widest font-mono mb-4">•••• •••• •••• 1234</div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-100">Card Holder Name</span>
                  <span className="text-blue-100">12/26</span>
                </div>
              </div>
              <button className="w-full bg-slate-700 hover:bg-slate-600 transition py-3 rounded-lg font-medium">
                Add Payment Method
              </button>
            </div>

            {/* Payments History */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">Payments</h2>
                <button className="text-blue-400 hover:text-blue-300 transition">
                  <Download size={20} />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700/50">
                      <th className="text-left py-4 px-4 text-slate-400 font-semibold text-sm uppercase tracking-wider">Date</th>
                      <th className="text-left py-4 px-4 text-slate-400 font-semibold text-sm uppercase tracking-wider">Description</th>
                      <th className="text-right py-4 px-4 text-slate-400 font-semibold text-sm uppercase tracking-wider">Amount</th>
                      <th className="text-right py-4 px-4 text-slate-400 font-semibold text-sm uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment, idx) => (
                      <tr key={idx} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition">
                        <td className="py-4 px-4 text-slate-300">{payment.date}</td>
                        <td className="py-4 px-4 text-slate-300">{payment.description}</td>
                        <td className="py-4 px-4 text-right text-white font-semibold">{payment.amount}</td>
                        <td className="py-4 px-4 text-right">
                          <button className="text-blue-400 hover:text-blue-300 text-sm transition">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Billing Alert */}
            <div className="bg-amber-900/20 border border-amber-700/30 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <AlertCircle size={24} className="text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-amber-300 mb-1">Upcoming Charge</h3>
                  <p className="text-sm text-amber-200/80">Your next billing date is March 14, 2024</p>
                </div>
              </div>
            </div>

            {/* Payment Buttons */}
            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-xl transition shadow-lg">
                Make a Payment
              </button>
              <button className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-xl transition">
                Download Invoice
              </button>
            </div>

            {/* Billing History */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-6">Billing History</h3>
              <div className="space-y-4">
                {billingHistory.map((item, idx) => (
                  <div key={idx} className="bg-slate-900/50 rounded-lg p-4 hover:bg-slate-900 transition cursor-pointer border border-slate-700/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-slate-300">{item.month}</span>
                      <span className="text-sm text-blue-400 font-mono">{item.date}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-400">{item.description}</p>
                      <p className="text-sm font-semibold text-white">{item.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subscription Info */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-4">Active Plans</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-green-600/30">
                  <div>
                    <p className="text-sm font-medium">Pro Plan</p>
                    <p className="text-xs text-slate-400">Renews Mar 14</p>
                  </div>
                  <span className="text-xs bg-green-600/20 text-green-400 px-2 py-1 rounded">Active</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-green-600/30">
                  <div>
                    <p className="text-sm font-medium">API Access</p>
                    <p className="text-xs text-slate-400">Renews Feb 14</p>
                  </div>
                  <span className="text-xs bg-green-600/20 text-green-400 px-2 py-1 rounded">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}