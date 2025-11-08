'use client';

import { useState } from 'react';
import { CheckCircle, XCircle, Clock, MessageSquare, User, AlertCircle } from 'lucide-react';

export default function ApprovalWorkflow() {
  const [activeFilter, setActiveFilter] = useState('pending');

  const approvalItems = [
    {
      id: 1,
      title: 'Mental Health Awareness Campaign',
      platform: 'Instagram',
      submittedBy: 'Priya Sharma',
      submittedDate: '2024-11-07',
      status: 'pending',
      priority: 'high',
      content: 'Let\'s talk about mental health! 🧠💚\n\nBreaking the stigma, one conversation at a time...',
      comments: 2
    },
    {
      id: 2,
      title: 'New Health Package Launch',
      platform: 'Facebook',
      submittedBy: 'Rahul Verma',
      submittedDate: '2024-11-07',
      status: 'pending',
      priority: 'high',
      content: '🎉 Exciting News! Introducing our comprehensive family health package...',
      comments: 5
    },
    {
      id: 3,
      title: 'Customer Testimonial - Mrs. Patel',
      platform: 'Twitter',
      submittedBy: 'Anjali Gupta',
      submittedDate: '2024-11-06',
      status: 'approved',
      priority: 'medium',
      content: '"Bharat Life Care has been amazing! Quick claim process and caring support team."',
      comments: 1
    },
    {
      id: 4,
      title: 'Yoga Day Celebration',
      platform: 'Instagram',
      submittedBy: 'Vikram Singh',
      submittedDate: '2024-11-06',
      status: 'revision',
      priority: 'medium',
      content: 'Celebrate International Yoga Day with us! 🧘‍♀️',
      comments: 3
    },
    {
      id: 5,
      title: 'Health Insurance Benefits Info',
      platform: 'LinkedIn',
      submittedBy: 'Neha Reddy',
      submittedDate: '2024-11-05',
      status: 'rejected',
      priority: 'low',
      content: 'Understanding your health insurance benefits made simple...',
      comments: 2
    }
  ];

  const filteredItems = activeFilter === 'all'
    ? approvalItems
    : approvalItems.filter(item => item.status === activeFilter);

  const stats = [
    { label: 'Pending Approval', count: approvalItems.filter(i => i.status === 'pending').length, color: 'bg-yellow-100 text-yellow-700' },
    { label: 'Approved', count: approvalItems.filter(i => i.status === 'approved').length, color: 'bg-green-100 text-green-700' },
    { label: 'Needs Revision', count: approvalItems.filter(i => i.status === 'revision').length, color: 'bg-orange-100 text-orange-700' },
    { label: 'Rejected', count: approvalItems.filter(i => i.status === 'rejected').length, color: 'bg-red-100 text-red-700' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock size={20} className="text-yellow-500" />;
      case 'approved':
        return <CheckCircle size={20} className="text-green-500" />;
      case 'revision':
        return <AlertCircle size={20} className="text-orange-500" />;
      case 'rejected':
        return <XCircle size={20} className="text-red-500" />;
      default:
        return null;
    }
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      high: 'bg-red-100 text-red-700 border-red-300',
      medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
      low: 'bg-gray-100 text-gray-700 border-gray-300'
    };
    return colors[priority as keyof typeof colors] || colors.low;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Approval Workflow</h1>
        <p className="text-gray-600 mt-1">Review and approve content before publishing</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className={`${stat.color} rounded-xl p-4`}>
            <p className="text-sm font-medium opacity-80">{stat.label}</p>
            <p className="text-3xl font-bold mt-2">{stat.count}</p>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="glass rounded-xl p-2">
        <div className="flex flex-wrap gap-2">
          {['all', 'pending', 'approved', 'revision', 'rejected'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                activeFilter === filter
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Approval Items */}
      <div className="space-y-4">
        {filteredItems.map((item) => (
          <div key={item.id} className="glass rounded-xl p-6 card-hover">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-4 flex-1">
                <div className="mt-1">{getStatusIcon(item.status)}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getPriorityBadge(item.priority)}`}>
                      {item.priority.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <span className="flex items-center space-x-1">
                      <User size={14} />
                      <span>{item.submittedBy}</span>
                    </span>
                    <span>•</span>
                    <span>{item.platform}</span>
                    <span>•</span>
                    <span>{new Date(item.submittedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="text-gray-700">{item.content}</p>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MessageSquare size={16} />
                    <span>{item.comments} comments</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {item.status === 'pending' && (
              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
                <button className="px-6 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center space-x-2">
                  <CheckCircle size={18} />
                  <span>Approve</span>
                </button>
                <button className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors flex items-center space-x-2">
                  <AlertCircle size={18} />
                  <span>Request Revision</span>
                </button>
                <button className="px-6 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center space-x-2">
                  <XCircle size={18} />
                  <span>Reject</span>
                </button>
                <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors flex items-center space-x-2">
                  <MessageSquare size={18} />
                  <span>Add Comment</span>
                </button>
              </div>
            )}

            {item.status === 'approved' && (
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2 text-green-600">
                  <CheckCircle size={18} />
                  <span className="font-medium">Approved and ready for scheduling</span>
                </div>
              </div>
            )}

            {item.status === 'revision' && (
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2 text-orange-600 mb-3">
                  <AlertCircle size={18} />
                  <span className="font-medium">Revision requested</span>
                </div>
                <button className="px-6 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors">
                  View Feedback & Edit
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Workflow Info */}
      <div className="glass rounded-xl p-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <h3 className="font-bold text-gray-900 mb-4">📋 Approval Workflow Process</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
            <div className="font-bold text-gray-900 mb-1">1. Submit</div>
            <p className="text-sm text-gray-600">Content creator submits for review</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-l-4 border-yellow-500">
            <div className="font-bold text-gray-900 mb-1">2. Review</div>
            <p className="text-sm text-gray-600">Manager reviews content quality</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-l-4 border-green-500">
            <div className="font-bold text-gray-900 mb-1">3. Approve</div>
            <p className="text-sm text-gray-600">Content approved for publishing</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
            <div className="font-bold text-gray-900 mb-1">4. Schedule</div>
            <p className="text-sm text-gray-600">Schedule post at optimal time</p>
          </div>
        </div>
      </div>
    </div>
  );
}
