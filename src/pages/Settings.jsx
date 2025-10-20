import React, { useState } from 'react';
import { Bell, Lock, Database, Zap, Shield, ChevronRight, Save } from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account');
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    marketingEmails: false,
    twoFactorAuth: true,
    apiKeyVisiblity: false,
    darkMode: true,
    autoSave: true,
    dataCollection: false,
    debugMode: false,
  });

  const handleToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const tabs = [
    { id: 'account', label: 'Account', icon: <Lock size={20} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
    { id: 'privacy', label: 'Privacy & Security', icon: <Shield size={20} /> },
    { id: 'api', label: 'API & Integration', icon: <Zap size={20} /> },
    { id: 'advanced', label: 'Advanced', icon: <Database size={20} /> },
  ];

  const renderAccountSettings = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4 sm:p-6 lg:p-8">
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Profile Information</h3>
        <div className="space-y-4 sm:space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
            <input type="text" placeholder="John Doe" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
            <input type="email" placeholder="john@example.com" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Username</label>
            <input type="text" placeholder="johndoe" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition" />
          </div>
          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2">
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4 sm:p-6 lg:p-8">
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Notification Preferences</h3>
        <div className="space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition">
            <div className="flex-1">
              <p className="font-medium text-white">Email Notifications</p>
              <p className="text-sm text-slate-400 mt-1">Receive notifications via email</p>
            </div>
            <button onClick={() => handleToggle('emailNotifications')} className={`relative w-12 h-7 rounded-full transition flex-shrink-0 ${settings.emailNotifications ? 'bg-blue-600' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${settings.emailNotifications ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition">
            <div className="flex-1">
              <p className="font-medium text-white">Push Notifications</p>
              <p className="text-sm text-slate-400 mt-1">Receive browser push notifications</p>
            </div>
            <button onClick={() => handleToggle('pushNotifications')} className={`relative w-12 h-7 rounded-full transition flex-shrink-0 ${settings.pushNotifications ? 'bg-blue-600' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${settings.pushNotifications ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition">
            <div className="flex-1">
              <p className="font-medium text-white">Marketing Emails</p>
              <p className="text-sm text-slate-400 mt-1">Receive promotional content and updates</p>
            </div>
            <button onClick={() => handleToggle('marketingEmails')} className={`relative w-12 h-7 rounded-full transition flex-shrink-0 ${settings.marketingEmails ? 'bg-blue-600' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${settings.marketingEmails ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4 sm:p-6 lg:p-8">
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Privacy & Security</h3>
        <div className="space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition">
            <div className="flex-1">
              <p className="font-medium text-white">Two-Factor Authentication</p>
              <p className="text-sm text-slate-400 mt-1">Enhance your account security</p>
            </div>
            <button onClick={() => handleToggle('twoFactorAuth')} className={`relative w-12 h-7 rounded-full transition flex-shrink-0 ${settings.twoFactorAuth ? 'bg-green-600' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${settings.twoFactorAuth ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition">
            <div className="flex-1">
              <p className="font-medium text-white">API Key Visibility</p>
              <p className="text-sm text-slate-400 mt-1">Show API keys in plain text</p>
            </div>
            <button onClick={() => handleToggle('apiKeyVisiblity')} className={`relative w-12 h-7 rounded-full transition flex-shrink-0 ${settings.apiKeyVisiblity ? 'bg-blue-600' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${settings.apiKeyVisiblity ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4 sm:p-6 lg:p-8">
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Active Sessions</h3>
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg">
            <div className="flex-1">
              <p className="font-medium text-white">Chrome - Windows</p>
              <p className="text-sm text-slate-400">Last active 2 hours ago</p>
            </div>
            <span className="text-xs bg-green-600/20 text-green-400 px-3 py-1 rounded-full w-fit">Active</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg">
            <div className="flex-1">
              <p className="font-medium text-white">Safari - iPhone</p>
              <p className="text-sm text-slate-400">Last active 1 day ago</p>
            </div>
            <button className="text-red-400 hover:text-red-300 text-sm transition w-fit">Logout</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAPISettings = () => (
    <div className="space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
        <h3 className="text-2xl font-semibold mb-6">API Keys</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg">
            <div>
              <p className="font-medium text-white">Production Key</p>
              <p className="text-sm text-slate-400 font-mono">sk-proj-••••••••••••</p>
            </div>
            <div className="flex gap-2">
              <button className="text-blue-400 hover:text-blue-300 text-sm transition">Copy</button>
              <button className="text-red-400 hover:text-red-300 text-sm transition">Revoke</button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg">
            <div>
              <p className="font-medium text-white">Development Key</p>
              <p className="text-sm text-slate-400 font-mono">sk-dev-••••••••••••</p>
            </div>
            <div className="flex gap-2">
              <button className="text-blue-400 hover:text-blue-300 text-sm transition">Copy</button>
              <button className="text-red-400 hover:text-red-300 text-sm transition">Revoke</button>
            </div>
          </div>
        </div>
        <button className="w-full mt-4 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition">
          Generate New Key
        </button>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
        <h3 className="text-2xl font-semibold mb-6">Webhooks</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg">
            <div>
              <p className="font-medium text-white">Payment Events</p>
              <p className="text-sm text-slate-400">https://example.com/webhooks/payments</p>
            </div>
            <button className="text-red-400 hover:text-red-300 text-sm transition">Remove</button>
          </div>
        </div>
        <button className="w-full mt-4 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition">
          Add Webhook
        </button>
      </div>
    </div>
  );

  const renderAdvancedSettings = () => (
    <div className="space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
        <h3 className="text-2xl font-semibold mb-6">Advanced Options</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition">
            <div>
              <p className="font-medium text-white">Dark Mode</p>
              <p className="text-sm text-slate-400 mt-1">Use dark theme</p>
            </div>
            <button onClick={() => handleToggle('darkMode')} className={`relative w-12 h-7 rounded-full transition ${settings.darkMode ? 'bg-blue-600' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${settings.darkMode ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition">
            <div>
              <p className="font-medium text-white">Auto-Save</p>
              <p className="text-sm text-slate-400 mt-1">Automatically save changes</p>
            </div>
            <button onClick={() => handleToggle('autoSave')} className={`relative w-12 h-7 rounded-full transition ${settings.autoSave ? 'bg-blue-600' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${settings.autoSave ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition">
            <div>
              <p className="font-medium text-white">Data Collection</p>
              <p className="text-sm text-slate-400 mt-1">Allow analytics and metrics</p>
            </div>
            <button onClick={() => handleToggle('dataCollection')} className={`relative w-12 h-7 rounded-full transition ${settings.dataCollection ? 'bg-blue-600' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${settings.dataCollection ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition">
            <div>
              <p className="font-medium text-white">Debug Mode</p>
              <p className="text-sm text-slate-400 mt-1">Enable detailed logging</p>
            </div>
            <button onClick={() => handleToggle('debugMode')} className={`relative w-12 h-7 rounded-full transition ${settings.debugMode ? 'bg-blue-600' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition ${settings.debugMode ? 'right-1' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-red-950/20 backdrop-blur-sm border border-red-600/30 rounded-2xl p-8">
        <h3 className="text-2xl font-semibold mb-6 text-red-400">Danger Zone</h3>
        <button className="w-full bg-red-600/20 hover:bg-red-600/30 border border-red-600/50 text-red-400 font-semibold py-3 rounded-lg transition">
          Delete Account
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 lg:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 lg:mb-3 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Settings</h1>
          <p className="text-slate-400 text-base lg:text-lg">Manage your account preferences and configurations.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Mobile: Horizontal scrollable tabs */}
          <div className="lg:hidden bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl overflow-x-auto">
            <nav className="flex gap-2 min-w-max">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-white/5 text-slate-300'
                  }`}
                >
                  <span className={activeTab === tab.id ? 'text-white' : 'text-slate-400'}>
                    {tab.icon}
                  </span>
                  <span className="font-medium text-sm">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Desktop: Vertical sidebar */}
          <div className="hidden lg:block bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-2 h-fit shadow-2xl">
            <nav className="space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30'
                      : 'hover:bg-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  <span className={activeTab === tab.id ? 'text-white' : 'text-slate-400'}>
                    {tab.icon}
                  </span>
                  <span className="font-medium text-sm">{tab.label}</span>
                  {activeTab === tab.id && (
                    <ChevronRight size={18} className="ml-auto opacity-80" />
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-3">
            {activeTab === 'account' && renderAccountSettings()}
            {activeTab === 'notifications' && renderNotificationSettings()}
            {activeTab === 'privacy' && renderPrivacySettings()}
            {activeTab === 'api' && renderAPISettings()}
            {activeTab === 'advanced' && renderAdvancedSettings()}
          </div>
        </div>
      </div>
    </div>
  );
}