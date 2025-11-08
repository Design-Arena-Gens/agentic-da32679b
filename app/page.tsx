'use client';

import { useState } from 'react';
import Dashboard from './components/Dashboard';
import ContentPlanner from './components/ContentPlanner';
import ContentCreator from './components/ContentCreator';
import ApprovalWorkflow from './components/ApprovalWorkflow';
import Scheduler from './components/Scheduler';
import Analytics from './components/Analytics';
import AIAssistant from './components/AIAssistant';
import { Menu, X } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'planner', label: 'Content Planner', icon: '📅' },
    { id: 'creator', label: 'Content Creator', icon: '✍️' },
    { id: 'approval', label: 'Approval Workflow', icon: '✅' },
    { id: 'scheduler', label: 'Scheduler', icon: '⏰' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="glass sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-healthcare-green to-healthcare-blue rounded-lg flex items-center justify-center text-white font-bold text-xl">
                B
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Bharat Life Care</h1>
                <p className="text-xs text-gray-500">Social Media Manager AI</p>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className={`glass border-b md:block ${mobileMenuOpen ? 'block' : 'hidden'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:space-x-1 py-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'planner' && <ContentPlanner />}
        {activeTab === 'creator' && <ContentCreator />}
        {activeTab === 'approval' && <ApprovalWorkflow />}
        {activeTab === 'scheduler' && <Scheduler />}
        {activeTab === 'analytics' && <Analytics />}
      </main>

      {/* AI Assistant Floating Button */}
      <AIAssistant />
    </div>
  );
}
