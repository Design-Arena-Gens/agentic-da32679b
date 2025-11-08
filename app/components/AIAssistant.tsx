'use client';

import { useState } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles } from 'lucide-react';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hello! 👋 I\'m your AI Social Media Assistant. How can I help you today?'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const quickActions = [
    '💡 Suggest content ideas',
    '📅 Optimal posting times',
    '📊 Performance summary',
    '✍️ Write a caption'
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const newMessages = [
      ...messages,
      { type: 'user', text: inputMessage }
    ];

    // Simulate AI response
    const responses: Record<string, string> = {
      'suggest content ideas': '🎯 Here are some content ideas for Bharat Life Care:\n\n1. "5 Signs You Need a Health Checkup" - Educational post\n2. Customer success story featuring a family\n3. Myth-busting video about health insurance\n4. Wellness tips for working professionals\n5. Behind-the-scenes at Bharat Life Care',
      'optimal posting times': '⏰ Based on your audience analysis:\n\nBest times to post:\n• Monday-Friday: 9 AM, 1 PM, 6 PM\n• Saturday: 11 AM, 4 PM\n• Sunday: 10 AM, 7 PM\n\nHighest engagement: Weekdays at 6 PM',
      'performance summary': '📈 Your performance this week:\n\n✅ Total Engagement: 24.5K (+15.3%)\n✅ Reach: 185K (+22.7%)\n✅ Best performing: Mental Health post\n✅ Top platform: Instagram (8.4% engagement)\n\nKeep up the great work!',
      'write a caption': '✍️ Here\'s a caption for your next post:\n\n"🌟 Your health journey starts with one step.\n\nAt Bharat Life Care, we\'re committed to supporting you every step of the way. From preventive care to comprehensive coverage, we\'ve got you covered. 💚\n\n#BharatLifeCare #HealthFirst #WellnessJourney"'
    };

    const response = responses[inputMessage.toLowerCase()] ||
      '🤖 I understand! Let me help you with that. Would you like me to:\n\n1. Create content\n2. Analyze performance\n3. Schedule posts\n4. Generate hashtags\n\nJust let me know!';

    setTimeout(() => {
      setMessages([...newMessages, { type: 'bot', text: response }]);
    }, 500);

    setMessages(newMessages);
    setInputMessage('');
  };

  const handleQuickAction = (action: string) => {
    setInputMessage(action.replace(/[^\w\s]/gi, ''));
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center z-50"
        >
          <Bot size={28} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] glass rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={24} />
              </div>
              <div>
                <h3 className="font-bold">AI Assistant</h3>
                <p className="text-xs opacity-90">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.type === 'user'
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-gray-900 shadow-sm'
                  }`}
                >
                  {message.type === 'bot' && (
                    <div className="flex items-center space-x-2 mb-2">
                      <Sparkles size={16} className="text-purple-500" />
                      <span className="text-xs font-semibold text-gray-500">AI Assistant</span>
                    </div>
                  )}
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="p-3 border-t border-gray-200 bg-white">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action)}
                  className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium hover:bg-purple-100 transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                onClick={handleSendMessage}
                className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
