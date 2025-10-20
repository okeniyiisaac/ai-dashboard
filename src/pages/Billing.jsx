import React, { useState } from "react";
import {
  CreditCard,
  Download,
  AlertCircle,
  ChevronRight,
} from "lucide-react";

export default function BillingPage() {
  const [payments] = useState([
    { date: "Mar 14, 2024", amount: "$12.99", description: "API Usage - GPT-4" },
    { date: "Feb 14, 2024", amount: "$43.49", description: "API Usage - Monthly Plan" },
    { date: "Jan 14, 2024", amount: "$35.00", description: "API Usage - Premium" },
  ]);

  const [billingHistory] = useState([
    { month: "Dec", date: "N4:15", description: "Teamya joke.", amount: "$12.99" },
    { month: "Nov", date: "N3:42", description: "API requests", amount: "$18.50" },
    { month: "Oct", date: "N2:08", description: "Premium support", amount: "$9.99" },
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Header */}
        <header className="text-center md:text-left">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            Billing
          </h1>
          <p className="text-slate-400 text-lg">
            View and manage your billing information and subscriptions.
          </p>
        </header>

        {/* Stats Grid */}
        <section className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { label: "Total Amount", value: "$1,234", color: "from-blue-400 to-cyan-400" },
            { label: "Current Balance", value: "$54.56", color: "from-green-400 to-emerald-400" },
            { label: "Active Subscriptions", value: "2", color: "from-indigo-400 to-purple-400" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-slate-900/70 backdrop-blur-md border border-slate-800/70 rounded-2xl p-6 hover:border-slate-700 transition shadow-lg shadow-black/20"
            >
              <p className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">
                {stat.label}
              </p>
              <p
                className={`text-3xl font-semibold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-x-hidden">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Payment Method */}
            <section className="bg-slate-900/70 backdrop-blur-md border border-slate-800/70 rounded-2xl p-8 shadow-lg shadow-black/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">Payment Method</h2>
                <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition">
                  Update
                </button>
              </div>
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 mb-4 shadow-md w-full max-w-full">
                <div className="flex items-center justify-between mb-6">
                  <CreditCard size={32} />
                  <span className="text-sm text-blue-100 font-medium">VISA</span>
                </div>
                <div className="text-2xl tracking-widest font-mono mb-4">•••• •••• •••• 1234</div>
                <div className="flex justify-between text-sm text-blue-100">
                  <span>Card Holder</span>
                  <span>12/26</span>
                </div>
              </div>
              <button className="w-full bg-slate-800 hover:bg-slate-700 transition py-3 rounded-lg font-medium">
                + Add Payment Method
              </button>
            </section>

            {/* Payments Table */}
            <section className="bg-slate-900/70 backdrop-blur-md border border-slate-800/70 rounded-2xl p-8 shadow-lg shadow-black/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">Payments</h2>
                <button className="text-blue-400 hover:text-blue-300 transition">
                  <Download size={20} />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] text-left">
                  <thead>
                    <tr className="border-b border-slate-800/70">
                      {["Date", "Description", "Amount", "Action"].map((col, i) => (
                        <th
                          key={i}
                          className={`py-3 px-4 text-sm text-slate-400 font-semibold uppercase tracking-wider ${
                            i > 1 ? "text-right" : ""
                          }`}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p, i) => (
                      <tr
                        key={i}
                        className="border-b border-slate-800/40 hover:bg-slate-800/40 transition"
                      >
                        <td className="py-4 px-4 text-slate-300">{p.date}</td>
                        <td className="py-4 px-4 text-slate-300">{p.description}</td>
                        <td className="py-4 px-4 text-right text-white font-semibold">
                          {p.amount}
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button className="text-blue-400 hover:text-blue-300 text-sm transition">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <aside className="space-y-8">
            {/* Upcoming Charge Alert */}
            <div className="bg-amber-900/20 border border-amber-700/40 rounded-2xl p-6 flex items-start gap-4 shadow-lg shadow-black/20">
              <AlertCircle size={24} className="text-amber-400 mt-1" />
              <div>
                <h3 className="font-semibold text-amber-300 mb-1">Upcoming Charge</h3>
                <p className="text-sm text-amber-200/80">
                  Your next billing date is <span className="font-medium">March 14, 2024</span>.
                </p>
              </div>
            </div>

            {/* Payment Buttons */}
            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 font-semibold py-3 rounded-xl shadow-lg transition">
                Make a Payment
              </button>
              <button className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 rounded-xl transition">
                Download Invoice
              </button>
            </div>

            {/* Billing History */}
            <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/70 rounded-2xl p-6 shadow-lg shadow-black/20">
              <h3 className="text-xl font-semibold mb-6">Billing History</h3>
              <div className="space-y-4">
                {billingHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-950/70 rounded-lg p-4 hover:bg-slate-900 transition border border-slate-800/60 cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-slate-300">
                        {item.month}
                      </span>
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

            {/* Active Plans */}
            <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/70 rounded-2xl p-6 shadow-lg shadow-black/20">
              <h3 className="text-xl font-semibold mb-4">Active Plans</h3>
              <div className="space-y-3">
                {[
                  { name: "Pro Plan", renew: "Mar 14" },
                  { name: "API Access", renew: "Feb 14" },
                ].map((plan, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-slate-950/60 rounded-lg border border-green-700/40"
                  >
                    <div>
                      <p className="text-sm font-medium">{plan.name}</p>
                      <p className="text-xs text-slate-400">Renews {plan.renew}</p>
                    </div>
                    <span className="text-xs bg-green-600/20 text-green-400 px-2 py-1 rounded">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
