import React from 'react';
import { Search, Plus, MessageSquare, Glasses } from 'lucide-react';

interface ChatMenuProps {
  startNewChat: () => void;
}

const ChatMenu: React.FC<ChatMenuProps> = ({ startNewChat }) => {
  const chatHistory = [
    { id: 1, title: 'What is Amari?', active: false },
    { id: 2, title: 'How to use the platform', active: false },
    { id: 3, title: 'Amari vs other platforms', active: false },
  ];

  const todayChats = ['New AI features'];
  const yesterdayChats = ['Team sync notes'];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-darkGray-900">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-darkGray-700">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-semibold text-black dark:text-white">Chat</span>
          <Search size={18} className="text-gray-400 dark:text-darkGray-500" />
        </div>
        
        <div className="flex flex-col gap-2">
          <button
            onClick={startNewChat}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-black text-white hover:bg-gray-800 rounded-lg text-sm font-medium transition-colors mb-2 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            <Plus size={16} />
            New Chat
          </button>
          <button
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white text-black hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors border border-black dark:bg-darkGray-800 dark:text-white dark:border-darkGray-700 dark:hover:bg-darkGray-700"
          >
             <Glasses size={16} />
            Incognito chat
          </button>
        </div>

      </div>

      {/* Saved Section */}
      <div className="px-4 py-3 border-b border-gray-200 dark:border-darkGray-700">
        <div className="text-xs text-gray-500 dark:text-darkGray-400 mb-3 uppercase tracking-wide">Saved</div>
        <div className="space-y-1">
          {chatHistory.map((chat) => (
            <div
              key={chat.id}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer text-sm transition-colors ${
                chat.active ? 'bg-gray-100 dark:bg-darkGray-700 text-black dark:text-white' : 'text-gray-600 dark:text-darkGray-300 hover:bg-gray-50 dark:hover:bg-darkGray-800'
              }`}
            >
              <MessageSquare size={16} />
              <span className="truncate">{chat.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Today Section */}
      <div className="flex-1 px-4 py-3 overflow-y-auto">
        <div className="text-xs text-gray-500 dark:text-darkGray-400 mb-3 uppercase tracking-wide">Saved</div>
        <div className="space-y-1 mb-6">
          {todayChats.map((chat, index) => (
            <div
              key={index}
              className="px-3 py-2 rounded-xl hover:bg-gray-50 cursor-pointer text-sm text-gray-600 truncate transition-colors dark:hover:bg-darkGray-800 dark:text-darkGray-300"
            >
              {chat}
            </div>
          ))}
        </div>

        <div className="text-xs text-gray-500 dark:text-darkGray-400 mb-3 uppercase tracking-wide">Yesterday</div>
        <div className="space-y-1">
          {yesterdayChats.map((chat, index) => (
            <div
              key={index}
              className="px-3 py-2 rounded-lg hover:bg-gray-50 cursor-pointer text-sm text-gray-600 truncate transition-colors dark:hover:bg-darkGray-800 dark:text-darkGray-300"
            >
              {chat}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatMenu; 