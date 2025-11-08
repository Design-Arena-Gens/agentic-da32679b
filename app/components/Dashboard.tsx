'use client';

import { TrendingUp, Users, Calendar, CheckCircle, Clock, MessageSquare } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Posts', value: '247', change: '+12%', icon: MessageSquare, color: 'bg-blue-500' },
    { label: 'Engagement Rate', value: '8.4%', change: '+2.3%', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Total Reach', value: '45.2K', change: '+18%', icon: Users, color: 'bg-purple-500' },
    { label: 'Scheduled Posts', value: '18', change: '+5', icon: Calendar, color: 'bg-orange-500' },
  ];

  const recentActivity = [
    { action: 'Post Published', content: 'World Health Day Campaign', time: '2 hours ago', status: 'success' },
    { action: 'Content Approved', content: 'Diabetes Awareness Post', time: '3 hours ago', status: 'success' },
    { action: 'Pending Approval', content: 'New Healthcare Package Launch', time: '5 hours ago', status: 'pending' },
    { action: 'Draft Created', content: 'Mental Health Week Series', time: '1 day ago', status: 'draft' },
  ];

  const upcomingPosts = [
    { title: 'Heart Health Tips', platform: 'Instagram', time: 'Today 6:00 PM', image: '❤️' },
    { title: 'Yoga & Wellness Guide', platform: 'Facebook', time: 'Tomorrow 9:00 AM', image: '🧘' },
    { title: 'Health Checkup Reminder', platform: 'Twitter', time: 'Tomorrow 2:00 PM', image: '🏥' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="glass rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                <stat.icon size={24} />
              </div>
              <span className="text-sm font-semibold text-green-600">{stat.change}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <Clock size={20} className="text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`mt-1 ${
                  activity.status === 'success' ? 'text-green-500' :
                  activity.status === 'pending' ? 'text-yellow-500' :
                  'text-gray-400'
                }`}>
                  <CheckCircle size={20} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.content}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Posts */}
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Upcoming Posts</h2>
            <Calendar size={20} className="text-gray-400" />
          </div>
          <div className="space-y-4">
            {upcomingPosts.map((post, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200 hover:border-primary-300 transition-colors">
                <div className="text-4xl">{post.image}</div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{post.title}</p>
                  <p className="text-sm text-gray-600">{post.platform}</p>
                  <p className="text-xs text-gray-400 mt-1">{post.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Performance */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="text-3xl mb-2">📘</div>
            <h3 className="font-bold text-gray-900">Facebook</h3>
            <p className="text-2xl font-bold text-blue-600 mt-2">15.2K</p>
            <p className="text-sm text-gray-600">Followers</p>
          </div>
          <div className="text-center p-6 rounded-lg bg-gradient-to-br from-pink-50 to-purple-100">
            <div className="text-3xl mb-2">📸</div>
            <h3 className="font-bold text-gray-900">Instagram</h3>
            <p className="text-2xl font-bold text-purple-600 mt-2">22.8K</p>
            <p className="text-sm text-gray-600">Followers</p>
          </div>
          <div className="text-center p-6 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-100">
            <div className="text-3xl mb-2">🐦</div>
            <h3 className="font-bold text-gray-900">Twitter</h3>
            <p className="text-2xl font-bold text-cyan-600 mt-2">8.5K</p>
            <p className="text-sm text-gray-600">Followers</p>
          </div>
        </div>
      </div>
    </div>
  );
}
