import React, { useState } from "react";

const allUsers = [
  {
    name: "John Carter",
    email: "john@aihub.com",
    plan: "Pro",
    requests: "2,345",
    lastActive: "Oct 12, 2025",
    status: "Active",
    avatar: "https://i.pravatar.cc/40?img=1",
  },
  {
    name: "Sarah Kim",
    email: "sarah@prompt.io",
    plan: "Free",
    requests: "450",
    lastActive: "Oct 10, 2025",
    status: "Trial",
    avatar: "https://i.pravatar.cc/40?img=2",
  },
  {
    name: "David Ross",
    email: "dross@techgen.com",
    plan: "Enterprise",
    requests: "8,910",
    lastActive: "Oct 13, 2025",
    status: "Active",
    avatar: "https://i.pravatar.cc/40?img=3",
  },
  {
    name: "Anna Li",
    email: "anna@modelai.com",
    plan: "Pro",
    requests: "1,020",
    lastActive: "Oct 9, 2025",
    status: "Suspended",
    avatar: "https://i.pravatar.cc/40?img=4",
  },
];

export default function UsersDashboard() {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filteredUsers = allUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());
    const matchesPlan = planFilter ? user.plan === planFilter : true;
    const matchesStatus = statusFilter ? user.status === statusFilter : true;
    return matchesSearch && matchesPlan && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-500/20 text-green-400 border border-green-500/30";
      case "Trial":
        return "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30";
      case "Suspended":
        return "bg-red-500/20 text-red-400 border border-red-500/30";
      default:
        return "bg-slate-500/20 text-slate-400";
    }
  };

  const getPlanColor = (plan) => {
    switch (plan) {
      case "Enterprise":
        return "bg-purple-500/20 text-purple-300";
      case "Pro":
        return "bg-blue-500/20 text-blue-300";
      case "Free":
        return "bg-slate-500/20 text-slate-300";
      default:
        return "bg-slate-500/20 text-slate-300";
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-8">Users</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
        {[
          { label: "Total Users", value: "1,200" },
          { label: "Active Users", value: "825" },
          { label: "New Users", value: "75" },
          { label: "Churn Rate", value: "3.2%" },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-slate-700/50 rounded-xl sm:rounded-2xl p-3 sm:p-4"
          >
            <p className="text-slate-400 text-xs sm:text-sm font-medium">
              {stat.label}
            </p>
            <p className="text-xl sm:text-2xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-slate-800/60 border border-slate-700 rounded-xl sm:rounded-2xl p-4 mb-6">
        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
          />
          <div className="flex gap-2 sm:gap-3">
            <select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
              className="flex-1 bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value="">Plan</option>
              <option value="Free">Free</option>
              <option value="Pro">Pro</option>
              <option value="Enterprise">Enterprise</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="flex-1 bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value="">Status</option>
              <option value="Active">Active</option>
              <option value="Trial">Trial</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:grid grid-cols-[1.5fr_2fr_1.3fr_1fr_1.2fr_0.8fr] text-xs text-slate-400 border-b border-slate-700 pb-3 mb-2 px-1">
        <p className="font-semibold">Name</p>
        <p className="font-semibold">Email</p>
        <p className="font-semibold">Plan</p>
        <p className="font-semibold">Requests</p>
        <p className="font-semibold">Last Active</p>
        <p className="font-semibold">Status</p>
      </div>

      {/* Users List */}
      <div className="space-y-2 sm:space-y-3">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user, i) => (
            <div
              key={i}
              className="lg:grid lg:grid-cols-[1.5fr_2fr_1.3fr_1fr_1.2fr_0.8fr] lg:items-center bg-gradient-to-r from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-xl p-4 hover:from-slate-800/60 hover:to-slate-900/60 hover:border-slate-600/80 transition-all duration-300"
            >
              {/* Mobile Card Layout */}
              <div className="lg:hidden space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full ring-2 ring-slate-700"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{user.name}</p>
                    <p className="text-xs text-slate-400">{user.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-slate-900/50 rounded-lg p-2">
                    <p className="text-slate-400">Plan</p>
                    <p
                      className={`font-semibold mt-1 px-2 py-1 rounded text-xs w-fit ${getPlanColor(
                        user.plan
                      )}`}
                    >
                      {user.plan}
                    </p>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-2">
                    <p className="text-slate-400">Requests</p>
                    <p className="font-semibold mt-1">{user.requests}</p>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-2">
                    <p className="text-slate-400">Active</p>
                    <p className="font-semibold mt-1 text-xs">
                      {user.lastActive.split(",")[0]}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(
                    user.status
                  )}`}
                >
                  {user.status}
                </span>
              </div>

              {/* Desktop Layout */}
              <div className="hidden lg:flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full ring-2 ring-slate-700"
                />
                <p className="font-medium text-sm">{user.name}</p>
              </div>
              <p className="hidden lg:block text-slate-300 text-sm break-words">
                {user.email}
              </p>
              <p className="hidden lg:block">
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${getPlanColor(
                    user.plan
                  )}`}
                >
                  {user.plan}
                </span>
              </p>
              <p className="hidden lg:block text-sm">{user.requests}</p>
              <p className="hidden lg:block text-sm text-slate-400">
                {user.lastActive}
              </p>
              <div className="hidden lg:flex items-center gap-2">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    user.status
                  )}`}
                >
                  {user.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-slate-800/30 rounded-xl border border-slate-700/50">
            <p className="text-slate-500 text-sm">No users found</p>
          </div>
        )}
      </div>
    </div>
  );
}
