'use client';

import { TrendingUp, TrendingDown, Users, Heart, MessageCircle, Share2, Eye } from 'lucide-react';

export default function Analytics() {
  const metrics = [
    { label: 'Total Engagement', value: '24.5K', change: '+15.3%', trend: 'up', icon: Heart, color: 'text-pink-500' },
    { label: 'Reach', value: '185K', change: '+22.7%', trend: 'up', icon: Users, color: 'text-blue-500' },
    { label: 'Comments', value: '3.2K', change: '+8.4%', trend: 'up', icon: MessageCircle, color: 'text-green-500' },
    { label: 'Shares', value: '1.8K', change: '-3.2%', trend: 'down', icon: Share2, color: 'text-purple-500' },
  ];

  const topPosts = [
    {
      title: 'Mental Health Awareness Campaign',
      platform: 'Instagram',
      engagement: '5.2K',
      reach: '45K',
      likes: '4.8K',
      comments: 234,
      shares: 156,
      date: '2024-11-05'
    },
    {
      title: 'Yoga for Beginners Guide',
      platform: 'Facebook',
      engagement: '3.8K',
      reach: '32K',
      likes: '3.4K',
      comments: 189,
      shares: 245,
      date: '2024-11-04'
    },
    {
      title: 'Customer Success Story',
      platform: 'Instagram',
      engagement: '3.1K',
      reach: '28K',
      likes: '2.9K',
      comments: 156,
      shares: 87,
      date: '2024-11-03'
    }
  ];

  const platformStats = [
    { platform: 'Instagram', followers: '22.8K', engagement: '8.4%', avgReach: '15.2K', color: 'from-pink-500 to-purple-500', icon: '📸' },
    { platform: 'Facebook', followers: '15.2K', engagement: '6.2%', avgReach: '12.8K', color: 'from-blue-600 to-blue-700', icon: '📘' },
    { platform: 'Twitter', followers: '8.5K', engagement: '5.8%', avgReach: '6.2K', color: 'from-sky-400 to-blue-500', icon: '🐦' },
    { platform: 'LinkedIn', followers: '5.3K', engagement: '4.2%', avgReach: '3.8K', color: 'from-blue-700 to-blue-800', icon: '💼' },
  ];

  const audienceInsights = [
    { demographic: '18-24 years', percentage: 22, count: '11.2K' },
    { demographic: '25-34 years', percentage: 38, count: '19.4K' },
    { demographic: '35-44 years', percentage: 25, count: '12.8K' },
    { demographic: '45+ years', percentage: 15, count: '7.6K' },
  ];

  const bestPerformingContent = [
    { type: 'Educational Posts', avgEngagement: '4.2K', trend: '+18%' },
    { type: 'Customer Testimonials', avgEngagement: '3.8K', trend: '+12%' },
    { type: 'Health Tips', avgEngagement: '3.5K', trend: '+9%' },
    { type: 'Service Promotions', avgEngagement: '2.1K', trend: '+5%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your social media performance and insights</p>
        </div>
        <div className="flex items-center space-x-3">
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="glass rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
              <metric.icon size={32} className={metric.color} />
              <div className={`flex items-center space-x-1 text-sm font-semibold ${
                metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span>{metric.change}</span>
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</h3>
            <p className="text-sm text-gray-600">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Platform Performance */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {platformStats.map((platform, index) => (
            <div key={index} className={`bg-gradient-to-br ${platform.color} rounded-xl p-6 text-white`}>
              <div className="text-4xl mb-3">{platform.icon}</div>
              <h3 className="text-lg font-bold mb-4">{platform.platform}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="opacity-90">Followers:</span>
                  <span className="font-bold">{platform.followers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-90">Engagement:</span>
                  <span className="font-bold">{platform.engagement}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-90">Avg Reach:</span>
                  <span className="font-bold">{platform.avgReach}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performing Posts */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Top Performing Posts</h2>
        <div className="space-y-4">
          {topPosts.map((post, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-5 hover:border-primary-300 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-2xl font-bold text-primary-500">#{index + 1}</span>
                    <h3 className="text-lg font-bold text-gray-900">{post.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{post.platform} • {post.date}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center space-x-1 text-primary-600 mb-1">
                    <Eye size={16} />
                  </div>
                  <div className="font-bold text-gray-900">{post.reach}</div>
                  <div className="text-xs text-gray-600">Reach</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center space-x-1 text-pink-500 mb-1">
                    <Heart size={16} />
                  </div>
                  <div className="font-bold text-gray-900">{post.likes}</div>
                  <div className="text-xs text-gray-600">Likes</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center space-x-1 text-green-500 mb-1">
                    <MessageCircle size={16} />
                  </div>
                  <div className="font-bold text-gray-900">{post.comments}</div>
                  <div className="text-xs text-gray-600">Comments</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center space-x-1 text-purple-500 mb-1">
                    <Share2 size={16} />
                  </div>
                  <div className="font-bold text-gray-900">{post.shares}</div>
                  <div className="text-xs text-gray-600">Shares</div>
                </div>
                <div className="text-center p-3 bg-primary-50 rounded-lg">
                  <div className="text-xs text-gray-600 mb-1">Total</div>
                  <div className="font-bold text-primary-600">{post.engagement}</div>
                  <div className="text-xs text-gray-600">Engagement</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Audience Demographics */}
        <div className="glass rounded-xl p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Audience Demographics</h2>
          <div className="space-y-4">
            {audienceInsights.map((insight, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">{insight.demographic}</span>
                  <span className="text-sm font-bold text-gray-900">{insight.count} ({insight.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-primary-400 to-primary-600 h-3 rounded-full transition-all"
                    style={{ width: `${insight.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Performing Content Types */}
        <div className="glass rounded-xl p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Best Performing Content</h2>
          <div className="space-y-4">
            {bestPerformingContent.map((content, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{content.type}</p>
                    <p className="text-sm text-gray-600">Avg: {content.avgEngagement}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-green-600">{content.trend}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="glass rounded-xl p-6 bg-gradient-to-br from-purple-50 to-blue-50">
        <h2 className="text-xl font-bold text-gray-900 mb-4">🤖 AI-Powered Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 border-l-4 border-green-500">
            <div className="font-bold text-gray-900 mb-2">✅ What's Working</div>
            <p className="text-sm text-gray-600">Educational health posts are getting 45% more engagement than promotional content.</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-l-4 border-yellow-500">
            <div className="font-bold text-gray-900 mb-2">💡 Recommendations</div>
            <p className="text-sm text-gray-600">Post more video content on Instagram. Videos get 3x more engagement than static posts.</p>
          </div>
          <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
            <div className="font-bold text-gray-900 mb-2">📊 Trend Alert</div>
            <p className="text-sm text-gray-600">Mental health content is trending up. Consider creating a weekly wellness series.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
