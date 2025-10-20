import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Box,
  PlaySquare,
  CreditCard,
  FileText,
  Settings,
  Menu,
  X,
} from 'lucide-react';

export default function Sidebar({ activeItem, onItemClick }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className='fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden'
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar - Always Fixed */}
      <div
        className={`fixed h-screen w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-40 transition-transform duration-300 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo / Brand */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="text-white font-semibold text-xl">AI Analytics</span>
          </div>

          {/* Close button for mobile */}
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {[
            { label: 'Dashboard', icon: LayoutDashboard },
            { label: 'Users', icon: Users },
            { label: 'Models', icon: Box },
            { label: 'Playground', icon: PlaySquare },
            { label: 'Billing', icon: CreditCard },
            { label: 'Logs', icon: FileText },
            { label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => {
                onItemClick(item.label);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeItem === item.label
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer / Profile */}
        <div className="p-4 border-t border-slate-800 flex items-center gap-3 px-2 flex-shrink-0">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-semibold">SA</span>
          </div>
          <div className="flex-1">
            <p className="text-white text-sm font-medium">Super Admin</p>
            <p className="text-slate-400 text-xs">neuroband@company.com</p>
          </div>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 md:hidden bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </>
  );
}