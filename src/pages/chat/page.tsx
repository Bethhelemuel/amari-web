import React, { RefObject } from 'react';
import { Bot, User } from 'lucide-react';

type Message = {
  id: number;
  content: string;
  isBot: boolean;
  timestamp: Date;
};

interface ChatPageProps {
  messages: Message[];
  isTyping: boolean;
  messagesEndRef: RefObject<HTMLDivElement | null>;
}

const ChatPage: React.FC<ChatPageProps> = ({ messages, isTyping, messagesEndRef }) => {
  return (
    <div className="flex-1 overflow-y-auto bg-white dark:bg-darkGray-900">
      {messages.length === 0 ? (
        <div className="h-full flex items-center justify-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#03A9F3] to-[#FF0101] bg-clip-text text-transparent">
            Hey Guest 
          </h1>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto px-6 py-8">
          {messages.map((message) => (
            <div key={message.id} className="mb-8">
              <div className={`flex gap-4 ${message.isBot ? '' : 'justify-end'}`}>
                {message.isBot && (
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={16} className="text-white" />
                  </div>
                )}
                
                <div className={`flex-1 ${message.isBot ? '' : 'max-w-2xl'}`}>
                  <div className={`p-4 rounded-lg ${
                    message.isBot 
                      ? 'bg-gray-50 dark:bg-darkGray-700 text-black dark:text-white border border-gray-200 dark:border-darkGray-600' 
                      : 'bg-black text-white ml-auto max-w-fit'
                  }`}>
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {message.content}
                    </div>
                  </div>
                </div>
                
                {!message.isBot && (
                  <div className="w-8 h-8 bg-gray-200 dark:bg-darkGray-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <User size={16} className="text-gray-600 dark:text-darkGray-200" />
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="mb-8">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="flex-1">
                  <div className="p-4 rounded-lg bg-gray-50 dark:bg-darkGray-700 border border-gray-200 dark:border-darkGray-600">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 dark:bg-darkGray-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 dark:bg-darkGray-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 dark:bg-darkGray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      )}
    </div>
  );
};

export default ChatPage; 