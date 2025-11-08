'use client';

import { useState } from 'react';
import { Sparkles, Image, Hash, AtSign, Send, Save, Eye } from 'lucide-react';

export default function ContentCreator() {
  const [platform, setPlatform] = useState('instagram');
  const [contentType, setContentType] = useState('post');
  const [caption, setCaption] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState(false);

  const platforms = [
    { id: 'instagram', name: 'Instagram', icon: '📸', color: 'from-pink-500 to-purple-500' },
    { id: 'facebook', name: 'Facebook', icon: '📘', color: 'from-blue-600 to-blue-700' },
    { id: 'twitter', name: 'Twitter', icon: '🐦', color: 'from-sky-400 to-blue-500' },
    { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: 'from-blue-700 to-blue-800' },
  ];

  const contentTypes = [
    { id: 'post', name: 'Regular Post', icon: '📝' },
    { id: 'story', name: 'Story', icon: '📱' },
    { id: 'reel', name: 'Reel/Video', icon: '🎬' },
    { id: 'carousel', name: 'Carousel', icon: '🎠' },
  ];

  const hashtagSuggestions = [
    '#BharatLifeCare', '#HealthcareIndia', '#WellnessJourney', '#HealthInsurance',
    '#PreventiveCare', '#HealthyLiving', '#MedicalCare', '#HealthFirst'
  ];

  const aiCaptionTemplates = [
    {
      title: 'Health Tip Monday',
      caption: '🌟 Start your week with wellness! Here are 5 simple ways to boost your immunity naturally:\n\n✓ Stay hydrated\n✓ Get 7-8 hours of sleep\n✓ Exercise regularly\n✓ Eat balanced meals\n✓ Manage stress\n\nYour health is your wealth! 💚\n\n#BharatLifeCare #HealthTips #WellnessMonday'
    },
    {
      title: 'Customer Testimonial',
      caption: '💙 "Bharat Life Care has been a blessing for my family. Quick claim settlement and excellent customer service!"\n\n- Mrs. Sharma, Mumbai\n\nYour trust drives us to serve better every day. Thank you for choosing us! 🙏\n\n#BharatLifeCare #CustomerLove #HealthInsurance'
    },
    {
      title: 'Service Promotion',
      caption: '🏥 Introducing our NEW Comprehensive Health Package!\n\n✨ Full body checkup\n✨ Dental coverage\n✨ Mental health support\n✨ 24/7 telemedicine\n\nProtect what matters most. Get covered today! 💚\n\n👉 Link in bio for details\n\n#BharatLifeCare #HealthInsurance #NewLaunch'
    }
  ];

  const generateAICaption = () => {
    const randomTemplate = aiCaptionTemplates[Math.floor(Math.random() * aiCaptionTemplates.length)];
    setCaption(randomTemplate.caption);
    setAiSuggestions(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Content Creator</h1>
        <p className="text-gray-600 mt-1">Create engaging content with AI-powered assistance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Content Creation Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Platform Selection */}
          <div className="glass rounded-xl p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Select Platform</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {platforms.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlatform(p.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    platform === p.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{p.icon}</div>
                  <div className="text-sm font-medium text-gray-900">{p.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Content Type */}
          <div className="glass rounded-xl p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Content Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {contentTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setContentType(type.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    contentType === type.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-1">{type.icon}</div>
                  <div className="text-xs font-medium text-gray-900">{type.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Caption Editor */}
          <div className="glass rounded-xl p-6">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-gray-700">Write Caption</label>
              <button
                onClick={generateAICaption}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                <Sparkles size={16} />
                <span>AI Generate</span>
              </button>
            </div>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write your caption here... or use AI to generate one!"
              className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            />
            <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
              <span>{caption.length} characters</span>
              <span>Optimal: 125-150 characters</span>
            </div>
          </div>

          {/* Media Upload */}
          <div className="glass rounded-xl p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Add Media</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-primary-400 transition-colors cursor-pointer">
              <Image size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 font-medium mb-2">Click to upload or drag and drop</p>
              <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button className="flex-1 min-w-[150px] px-6 py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors flex items-center justify-center space-x-2">
              <Send size={20} />
              <span>Submit for Approval</span>
            </button>
            <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors flex items-center space-x-2">
              <Save size={20} />
              <span>Save Draft</span>
            </button>
            <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors flex items-center space-x-2">
              <Eye size={20} />
              <span>Preview</span>
            </button>
          </div>
        </div>

        {/* Sidebar - Suggestions */}
        <div className="space-y-6">
          {/* Hashtag Suggestions */}
          <div className="glass rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Hash size={20} className="text-primary-500" />
              <h3 className="font-bold text-gray-900">Suggested Hashtags</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {hashtagSuggestions.map((tag, index) => (
                <button
                  key={index}
                  onClick={() => setCaption(caption + ' ' + tag)}
                  className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm hover:bg-blue-100 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* AI Caption Templates */}
          <div className="glass rounded-xl p-6 bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles size={20} className="text-purple-500" />
              <h3 className="font-bold text-gray-900">AI Templates</h3>
            </div>
            <div className="space-y-3">
              {aiCaptionTemplates.map((template, index) => (
                <button
                  key={index}
                  onClick={() => setCaption(template.caption)}
                  className="w-full text-left p-3 bg-white rounded-lg border border-purple-200 hover:border-purple-400 transition-colors"
                >
                  <p className="font-medium text-gray-900 text-sm">{template.title}</p>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{template.caption}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Best Posting Times */}
          <div className="glass rounded-xl p-6">
            <h3 className="font-bold text-gray-900 mb-4">⏰ Best Times to Post</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Monday-Friday</span>
                <span className="font-medium text-gray-900">9AM, 1PM, 6PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Saturday</span>
                <span className="font-medium text-gray-900">11AM, 4PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Sunday</span>
                <span className="font-medium text-gray-900">10AM, 7PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
