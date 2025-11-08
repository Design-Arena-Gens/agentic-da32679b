'use client';

import { useState } from 'react';
import { Calendar, Clock, Send, Pause, Play, Trash2 } from 'lucide-react';
import { format, addDays, addHours } from 'date-fns';

export default function Scheduler() {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('list');

  const scheduledPosts = [
    {
      id: 1,
      title: 'Mental Health Awareness',
      platform: 'Instagram',
      scheduledTime: addHours(new Date(), 3),
      status: 'scheduled',
      preview: 'Let\'s talk about mental health! 🧠💚',
      engagement: { estimated: '2.5K' }
    },
    {
      id: 2,
      title: 'Yoga Tips for Beginners',
      platform: 'Facebook',
      scheduledTime: addDays(new Date(), 1),
      status: 'scheduled',
      preview: '🧘‍♀️ Start your wellness journey with these simple yoga poses...',
      engagement: { estimated: '1.8K' }
    },
    {
      id: 3,
      title: 'Health Insurance Guide',
      platform: 'LinkedIn',
      scheduledTime: addDays(new Date(), 1),
      status: 'scheduled',
      preview: 'Understanding your health insurance benefits made simple...',
      engagement: { estimated: '950' }
    },
    {
      id: 4,
      title: 'Customer Success Story',
      platform: 'Twitter',
      scheduledTime: addDays(new Date(), 2),
      status: 'paused',
      preview: '"Bharat Life Care saved my family during tough times..." - Mr. Kumar',
      engagement: { estimated: '1.2K' }
    },
    {
      id: 5,
      title: 'Wellness Wednesday Tips',
      platform: 'Instagram',
      scheduledTime: addDays(new Date(), 2),
      status: 'scheduled',
      preview: '💚 5 Simple Ways to Stay Healthy This Week',
      engagement: { estimated: '3.1K' }
    }
  ];

  const getPlatformColor = (platform: string) => {
    const colors: Record<string, string> = {
      Instagram: 'from-pink-500 to-purple-500',
      Facebook: 'from-blue-600 to-blue-700',
      Twitter: 'from-sky-400 to-blue-500',
      LinkedIn: 'from-blue-700 to-blue-800'
    };
    return colors[platform] || 'from-gray-500 to-gray-600';
  };

  const getPlatformIcon = (platform: string) => {
    const icons: Record<string, string> = {
      Instagram: '📸',
      Facebook: '📘',
      Twitter: '🐦',
      LinkedIn: '💼'
    };
    return icons[platform] || '📱';
  };

  const timeSlots = [
    { time: '9:00 AM', recommended: true, engagement: 'High' },
    { time: '1:00 PM', recommended: true, engagement: 'Medium' },
    { time: '6:00 PM', recommended: true, engagement: 'High' },
    { time: '9:00 PM', recommended: false, engagement: 'Low' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Scheduler</h1>
          <p className="text-gray-600 mt-1">Manage and schedule your social media posts</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'list'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            List View
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'calendar'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Calendar View
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass rounded-xl p-4">
          <div className="text-sm text-gray-600 mb-1">Total Scheduled</div>
          <div className="text-3xl font-bold text-primary-600">
            {scheduledPosts.filter(p => p.status === 'scheduled').length}
          </div>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="text-sm text-gray-600 mb-1">Publishing Today</div>
          <div className="text-3xl font-bold text-green-600">3</div>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="text-sm text-gray-600 mb-1">Paused</div>
          <div className="text-3xl font-bold text-yellow-600">
            {scheduledPosts.filter(p => p.status === 'paused').length}
          </div>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="text-sm text-gray-600 mb-1">Next Post In</div>
          <div className="text-3xl font-bold text-purple-600">3h</div>
        </div>
      </div>

      {/* Scheduled Posts List */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Scheduled Posts</h2>
        <div className="space-y-4">
          {scheduledPosts.map((post) => (
            <div key={post.id} className="border border-gray-200 rounded-xl p-5 hover:border-primary-300 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4 flex-1">
                  <div className={`w-12 h-12 bg-gradient-to-br ${getPlatformColor(post.platform)} rounded-lg flex items-center justify-center text-2xl`}>
                    {getPlatformIcon(post.platform)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{post.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        post.status === 'scheduled'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {post.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{post.preview}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Calendar size={16} />
                        <span>{format(post.scheduledTime, 'MMM d, yyyy')}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Clock size={16} />
                        <span>{format(post.scheduledTime, 'h:mm a')}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-primary-600">
                        <span>📊</span>
                        <span>Est. Reach: {post.engagement.estimated}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
                {post.status === 'scheduled' && (
                  <button className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg text-sm font-medium hover:bg-yellow-200 transition-colors flex items-center space-x-2">
                    <Pause size={16} />
                    <span>Pause</span>
                  </button>
                )}
                {post.status === 'paused' && (
                  <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors flex items-center space-x-2">
                    <Play size={16} />
                    <span>Resume</span>
                  </button>
                )}
                <button className="px-4 py-2 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-200 transition-colors flex items-center space-x-2">
                  <Clock size={16} />
                  <span>Reschedule</span>
                </button>
                <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors flex items-center space-x-2">
                  <Send size={16} />
                  <span>Post Now</span>
                </button>
                <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors flex items-center space-x-2">
                  <Trash2 size={16} />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optimal Posting Times */}
      <div className="glass rounded-xl p-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <h2 className="text-lg font-bold text-gray-900 mb-4">⏰ Optimal Posting Times</h2>
        <p className="text-sm text-gray-600 mb-4">Based on your audience engagement patterns</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {timeSlots.map((slot, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg p-4 border-2 ${
                slot.recommended ? 'border-green-400' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-gray-900">{slot.time}</span>
                {slot.recommended && <span className="text-green-500">⭐</span>}
              </div>
              <div className={`text-sm font-medium ${
                slot.engagement === 'High' ? 'text-green-600' :
                slot.engagement === 'Medium' ? 'text-yellow-600' :
                'text-gray-600'
              }`}>
                {slot.engagement} Engagement
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Auto-Schedule Feature */}
      <div className="glass rounded-xl p-6 border-2 border-primary-200 bg-gradient-to-br from-primary-50 to-purple-50">
        <div className="flex items-start space-x-4">
          <div className="text-4xl">🤖</div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-2">AI Auto-Schedule</h3>
            <p className="text-gray-600 mb-4">
              Let AI automatically schedule your approved posts at optimal times for maximum engagement
            </p>
            <button className="px-6 py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors">
              Enable Auto-Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
