'use client';

import { useState } from 'react';
import { Calendar, Plus, Edit2, Trash2, Copy } from 'lucide-react';
import { format, addDays, startOfWeek } from 'date-fns';

export default function ContentPlanner() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);

  const contentCalendar = [
    { id: 1, date: new Date(), title: 'Mental Health Awareness', platform: 'Instagram', status: 'scheduled', category: 'Education' },
    { id: 2, date: addDays(new Date(), 1), title: 'Health Insurance Benefits', platform: 'Facebook', status: 'draft', category: 'Services' },
    { id: 3, date: addDays(new Date(), 2), title: 'Customer Testimonial', platform: 'Twitter', status: 'scheduled', category: 'Engagement' },
    { id: 4, date: addDays(new Date(), 3), title: 'Wellness Wednesday Tips', platform: 'Instagram', status: 'draft', category: 'Education' },
  ];

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(startOfWeek(new Date()), i);
    return {
      day: format(date, 'EEE'),
      date: format(date, 'd'),
      fullDate: date,
    };
  });

  const contentThemes = [
    { name: 'Health Education', color: 'bg-blue-100 text-blue-700', count: 12 },
    { name: 'Services Promotion', color: 'bg-green-100 text-green-700', count: 8 },
    { name: 'Customer Stories', color: 'bg-purple-100 text-purple-700', count: 6 },
    { name: 'Wellness Tips', color: 'bg-orange-100 text-orange-700', count: 10 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Planner</h1>
          <p className="text-gray-600 mt-1">Plan and organize your social media content strategy</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-6 py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Add Content</span>
        </button>
      </div>

      {/* Content Themes */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Content Themes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contentThemes.map((theme, index) => (
            <div key={index} className={`${theme.color} rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow`}>
              <p className="font-semibold">{theme.name}</p>
              <p className="text-2xl font-bold mt-2">{theme.count}</p>
              <p className="text-sm opacity-75 mt-1">posts planned</p>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar View */}
      <div className="glass rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
            <Calendar size={20} />
            <span>This Week</span>
          </h2>
          <div className="text-sm text-gray-600">
            {format(startOfWeek(new Date()), 'MMM d')} - {format(addDays(startOfWeek(new Date()), 6), 'MMM d, yyyy')}
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {weekDays.map((day, index) => (
            <div key={index} className="text-center">
              <div className="text-xs font-semibold text-gray-500 mb-2">{day.day}</div>
              <div className={`w-full aspect-square rounded-lg flex items-center justify-center font-bold ${
                day.date === format(new Date(), 'd')
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {day.date}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Planned Content List */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Planned Content</h2>
        <div className="space-y-3">
          {contentCalendar.map((content) => (
            <div key={content.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-primary-300 transition-colors">
              <div className="flex items-center space-x-4 flex-1">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                  {format(content.date, 'd')}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{content.title}</h3>
                  <div className="flex items-center space-x-3 mt-1">
                    <span className="text-sm text-gray-600">{content.platform}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-sm text-gray-600">{content.category}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      content.status === 'scheduled'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {content.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Copy size={18} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit2 size={18} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={18} className="text-red-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Content Suggestions */}
      <div className="glass rounded-xl p-6 bg-gradient-to-br from-purple-50 to-blue-50">
        <h2 className="text-lg font-bold text-gray-900 mb-4">🤖 AI Content Suggestions</h2>
        <div className="space-y-3">
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <p className="font-medium text-gray-900">World Diabetes Day - November 14</p>
            <p className="text-sm text-gray-600 mt-1">Create awareness content about diabetes prevention and management</p>
            <button className="mt-3 text-sm text-primary-600 font-medium hover:text-primary-700">
              Add to Calendar →
            </button>
          </div>
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <p className="font-medium text-gray-900">Mental Health Week Campaign</p>
            <p className="text-sm text-gray-600 mt-1">Series of 5 posts about mental wellness and stress management</p>
            <button className="mt-3 text-sm text-primary-600 font-medium hover:text-primary-700">
              Add to Calendar →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
