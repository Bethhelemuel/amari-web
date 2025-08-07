import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Send, User, Bot, Menu, Plus, MessageSquare, Settings, Share, Mail, Paperclip, Mic, ChevronDown, Search, Sparkles, RotateCcw, FileText, BarChart3, Home, Zap, Users, Calendar, BookOpen, Folder, Sun, Moon, LogOut } from 'lucide-react';
import AmariLogo from './assets/Images/Amari_Logo.svg';

// Import Page Components
import HomePage from './pages/home/page';
import ChatPage from './pages/chat/page';
import EmailPage from './pages/email/page';
import UsersPage from './pages/users/page';
import CalendarPage from './pages/calendar/page';
import FilesPage from './pages/files/page';

// Import Secondary Sidebar Components
import HomeSecondarySidebar from './pages/home/HomeSecondarySidebar';
import ChatMenu from './pages/chat/ChatMenu';
import EmailSecondarySidebar from './pages/email/EmailSecondarySidebar';
import UsersSecondarySidebar from './pages/users/UsersSecondarySidebar';
import CalendarSecondarySidebar from './pages/calendar/CalendarSecondarySidebar';
import FilesSecondarySidebar from './pages/files/FilesSecondarySidebar';

// // Import Menu Data (Removed)
// import HomeMenu from './pages/home/menu';
// import ChatMenu from './pages/chat/menu';
// import EmailMenu from './pages/email/menu';
// import UsersMenu from './pages/users/menu';
// import CalendarMenu from './pages/calendar/menu';
// import FilesMenu from './pages/files/menu';

type Message = {
  id: number;
  content: string;
  isBot: boolean;
  timestamp: Date;
};

const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isUserMenuDropdownOpen, setIsUserMenuDropdownOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const location = useLocation();

  // State to store random colors for each path
  const [pathColors, setPathColors] = useState<{ [key: string]: string }>({});

  // Assign a random color to the current path when it changes
  useEffect(() => {
    if (!pathColors[location.pathname]) {
      const colors = ['text-red-500', 'text-blue-500'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      setPathColors(prevColors => ({
        ...prevColors,
        [location.pathname]: randomColor
      }));
    }
  }, [location.pathname, pathColors]);

  // Static navigation items
  const staticNavItems = [
    { id: 'home', icon: <Home size={20} />, label: 'Home', path: '/home' },
    { id: 'chat', icon: <MessageSquare size={20} />, label: 'Chat', path: '/chat' },
    { id: 'email', icon: <Mail size={20} />, label: 'Email', path: '/email' },
    { id: 'users', icon: <Users size={20} />, label: 'Users', path: '/users' },
    { id: 'calendar', icon: <Calendar size={20} />, label: 'Calendar', path: '/calendar' },
    { id: 'files', icon: <Folder size={20} />, label: 'Files', path: '/files' },
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const simulateAIResponse = (userMessage: string) => {
    setIsTyping(true);
    setTimeout(() => {
      const botResponse = `I received your message: "${userMessage}". This is a simulated AI response.`;
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: prevMessages.length + 1,
          content: botResponse,
          isBot: true,
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = () => {
    const userMessage = inputValue.trim();
    if (userMessage) {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: prevMessages.length + 1,
          content: userMessage,
          isBot: false,
          timestamp: new Date(),
        },
      ]);
      setInputValue('');
      simulateAIResponse(userMessage);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const startNewChat = () => {
    setMessages([]);
    setInputValue('');
    setIsTyping(false);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode); 
    document.documentElement.classList.toggle('dark');
  };

  const getSecondarySidebarContent = () => {
    switch (location.pathname) {
      case '/home':
        return <HomeSecondarySidebar />;
      case '/chat':
        return <ChatMenu startNewChat={startNewChat} />;
      case '/email':
        return <EmailSecondarySidebar />;
      case '/users':
        return <UsersSecondarySidebar />;
      case '/calendar':
        return <CalendarSecondarySidebar />;
      case '/files':
        return <FilesSecondarySidebar />;
      default:
        return <HomeSecondarySidebar />; // Default secondary sidebar for unknown paths
    }
  };

  const currentSecondarySidebarContent = getSecondarySidebarContent();

  return (
    <div className="flex h-screen w-screen bg-gray-50 dark:bg-darkGray-900 text-black dark:text-white">
      {/* Left Sidebar (Permanent) */}
      <div className="w-20 bg-white dark:bg-darkGray-900 border-r border-gray-200 dark:border-darkGray-700 flex flex-col items-center py-4 px-2">
        {/* Logo */}
        <div className="mb-8">
          <img src={AmariLogo} alt="Amari Logo" className="h-10 object-cover dark:filter dark:invert" />
        </div>

        {/* Navigation */}
        <nav className="flex flex-col items-center gap-4 flex-1">
          {staticNavItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center text-sm transition-colors ${
                location.pathname === item.path 
                  ? `bg-gray-100 dark:bg-darkGray-800 ${pathColors[item.path]}` 
                  : 'text-gray-600 dark:text-darkGray-400 hover:bg-gray-200 dark:hover:bg-darkGray-800 hover:text-blue-500'
              }`}
            >
              <div className={`${location.pathname === item.path ? pathColors[item.path] : 'text-gray-600 dark:text-darkGray-400'}`}>{item.icon}</div>
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2 mt-auto">
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors dark:text-darkGray-400 dark:hover:bg-darkGray-700"
          >
            <div>
              <Sun size={20} className="hidden dark:block" />
              <Moon size={20} className="block dark:hidden" />
            </div>
          </button>
          {/* User Menu Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuDropdownOpen(!isUserMenuDropdownOpen)}
              className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors dark:text-darkGray-400 dark:hover:bg-darkGray-700"
            >
              <div><User size={20} /></div>
            </button>
            {isUserMenuDropdownOpen && (
              <ul className="absolute left-0 bottom-full mb-2 w-48 bg-white dark:bg-darkGray-800 border border-gray-200 dark:border-darkGray-700 rounded-lg shadow-lg z-10 py-1">
                <li className="px-4 py-2 text-sm text-gray-500 dark:text-darkGray-400 cursor-not-allowed border-b border-gray-100 dark:border-darkGray-700 mb-1">
                  user@amari.com
                </li>
                <li>
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-darkGray-200 hover:bg-gray-100 dark:hover:bg-darkGray-700">
                    Profile
                  </button>
                </li>
                <li>
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-darkGray-200 hover:bg-gray-100 dark:hover:bg-darkGray-700 flex items-center gap-2">
                  Settings
                  </button>
                </li>
                <li>
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-darkGray-200 hover:bg-gray-100 dark:hover:bg-darkGray-700">
                    FAQ
                  </button>
                </li>
                <li>
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-darkGray-200 hover:bg-gray-100 dark:hover:bg-darkGray-700">
                    Terms and Policy
                  </button>
                </li>
                <li>
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-darkGray-200 hover:bg-gray-100 dark:hover:bg-darkGray-700 flex items-center gap-2">
                    <LogOut size={16} /> Logout
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Chat Sidebar (Dynamic Content) */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 bg-white dark:bg-darkGray-900 border-r border-gray-200 dark:border-darkGray-700 flex flex-col overflow-hidden`}>
        {currentSecondarySidebarContent}
      </div>

      {/* Main Chat Area / Page Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-darkGray-700 bg-white dark:bg-darkGray-900">
          <div className="flex items-center gap-4">
            {/* Toggler for the Chat Sidebar */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors dark:hover:bg-darkGray-700 dark:text-darkGray-400"
            >
              <Menu size={20} className="dark:text-darkGray-400" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 dark:bg-darkGray-800 dark:text-darkGray-200 dark:hover:bg-darkGray-700 dark:border-darkGray-700"
              >
                Languages <ChevronDown size={12} className="inline-block ml-1 dark:text-darkGray-200" />
              </button>
              {isLanguageDropdownOpen && (
                <ul className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-48 bg-white dark:bg-darkGray-800 border border-gray-200 dark:border-darkGray-700 rounded-lg shadow-lg z-10 py-1">
                  {[    'Afrikaans',
    'English',
    'isiNdebele',
    'isiXhosa',
    'isiZulu',
    'Sepedi',
    'Sesotho',
    'Setswana',
    'siSwati',
    'Tshivenda',
    'Xitsonga',].map((lang) => (
                    <li key={lang}>
                      <button className="block w-full text-center px-4 py-2 text-sm text-gray-700 dark:text-darkGray-200 hover:bg-gray-100 dark:hover:bg-darkGray-700">
                        {lang}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 dark:bg-darkGray-800 dark:text-darkGray-200 dark:hover:bg-darkGray-700 dark:border-darkGray-700">
              Share
            </button>
            <button className="px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800 transition-colors dark:bg-white dark:text-black dark:hover:bg-gray-200">
              New Chat
            </button>
          </div>
        </div>

        {/* Page Content based on Route */}
        <Routes>
          <Route path="/home" element={<HomePage />} />
          <Route path="/chat" element={<ChatPage messages={messages} isTyping={isTyping} messagesEndRef={messagesEndRef} />} />
          <Route path="/email" element={<EmailPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/files" element={<FilesPage />} />
          <Route path="/" element={<HomePage />} /> {/* Default route */}
        </Routes>

        {/* Input Area (only for chat page) */}
        {location.pathname === '/chat' && (
          <div className="border-t border-gray-200 dark:border-darkGray-700 bg-white dark:bg-darkGray-900 p-6">
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="border border-gray-200 dark:border-darkGray-700 rounded-lg p-3 bg-white dark:bg-darkGray-800 flex flex-col">
                  <div className="flex-1 relative">
                    <textarea
                      ref={inputRef}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask me anything..."
                      className="w-full bg-transparent resize-none outline-none text-black dark:text-white placeholder-gray-500 dark:placeholder-darkGray-400 max-h-32"
                      style={{
                        minHeight: '24px',
                        height: 'auto'
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-darkGray-700">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors dark:hover:bg-darkGray-700">
                        <Paperclip size={18} className="text-gray-500 dark:text-darkGray-400" />
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1 text-xs text-gray-600 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 dark:bg-darkGray-700 dark:text-darkGray-200 dark:hover:bg-darkGray-600 dark:border-darkGray-600">
                        Select Source
                        <ChevronDown size={12} className="dark:text-darkGray-200" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors dark:hover:bg-darkGray-700">
                        <Mic size={18} className="text-gray-500 dark:text-darkGray-400" />
                      </button>
                      <button
                        onClick={handleSendMessage}
                        disabled={!inputValue.trim() || isTyping}
                        className="p-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors dark:bg-darkGray-700 dark:text-white dark:hover:bg-darkGray-600"
                      >
                        <Send size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-500 dark:text-darkGray-400 text-center mt-4">
                AI may display inaccurate info, so please double-check the responses.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;