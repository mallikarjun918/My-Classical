import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Smile, Paperclip, MoreVertical, Minimize2, Maximize2 } from 'lucide-react';
import { useChatStore } from '../../store/useChatStore';

const ChatWidget = () => {
  const { isOpen, closeChat, activeSeller, activeProduct, messages, sendMessage } = useChatStore();
  const [inputText, setInputText] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized]);

  if (!isOpen || !activeSeller) return null;

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
    
    // Simulate seller typing and replying for prototype
    setTimeout(() => {
      useChatStore.setState(state => ({
        messages: [...state.messages, {
          id: Date.now() + 1,
          senderId: 'seller',
          text: "I'll be happy to answer that! Please give me a moment to check the records.",
          timestamp: new Date().toISOString()
        }]
      }));
    }, 2000);
  };

  if (isMinimized) {
    return (
      <div 
        className="fixed bottom-6 right-6 z-50 bg-primary-600 text-white p-4 rounded-full shadow-2xl cursor-pointer hover:bg-primary-700 hover:scale-105 transition-all flex items-center group"
        onClick={() => setIsMinimized(false)}
      >
        <div className="relative">
          <img src={`https://ui-avatars.com/api/?name=${activeSeller.name}&background=fff&color=2563EB`} alt={activeSeller.name} className="w-10 h-10 rounded-full border-2 border-white" />
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-primary-600 rounded-full"></span>
        </div>
        <div className="w-0 overflow-hidden group-hover:w-32 transition-all duration-300 ml-0 group-hover:ml-3 whitespace-nowrap font-medium">
          Chat with {activeSeller.name}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-[360px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col h-[500px] max-h-[80vh] transition-all duration-300">
      
      {/* Header */}
      <div className="bg-primary-600 p-4 flex items-center justify-between text-white">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img src={`https://ui-avatars.com/api/?name=${activeSeller.name}&background=fff&color=2563EB`} alt={activeSeller.name} className="w-10 h-10 rounded-full border border-primary-400" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-primary-600 rounded-full"></span>
          </div>
          <div>
            <h4 className="font-bold text-sm">{activeSeller.name}</h4>
            <p className="text-[10px] text-primary-100 uppercase tracking-wide">Online • Avg reply: 5m</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"><MoreVertical className="w-4 h-4" /></button>
          <button onClick={() => setIsMinimized(true)} className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"><Minimize2 className="w-4 h-4" /></button>
          <button onClick={closeChat} className="p-1.5 hover:bg-red-500 rounded-lg transition-colors"><X className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Context Banner */}
      {activeProduct && (
        <div className="bg-blue-50 border-b border-blue-100 p-3 flex items-center space-x-3">
          <img src={activeProduct.image} alt={activeProduct.title} className="w-10 h-10 rounded-md object-cover" />
          <div className="flex-1 overflow-hidden">
            <p className="text-xs text-gray-500 font-medium">Inquiry about:</p>
            <p className="text-sm font-bold text-gray-900 truncate">{activeProduct.title}</p>
          </div>
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
        {messages.map((msg) => {
          const isMe = msg.senderId === 'me';
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl ${isMe ? 'bg-primary-600 text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-900 rounded-bl-none shadow-sm'}`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className={`text-[10px] mt-1 text-right ${isMe ? 'text-primary-200' : 'text-gray-400'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-gray-100">
        <form onSubmit={handleSend} className="flex items-center bg-gray-50 border border-gray-200 rounded-full p-1 pl-3">
          <button type="button" className="text-gray-400 hover:text-gray-600 p-1"><Smile className="w-5 h-5" /></button>
          <button type="button" className="text-gray-400 hover:text-gray-600 p-1"><Paperclip className="w-5 h-5" /></button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-2 text-gray-900 outline-none"
          />
          <button 
            type="submit" 
            disabled={!inputText.trim()}
            className="bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
};

export default ChatWidget;
