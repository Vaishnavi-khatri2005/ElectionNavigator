import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { getChatResponse } from './chatLogic';
import './ChatAssistant.css';

interface Message {
  id: string;
  sender: 'user' | 'agent';
  text: string;
}

const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'agent',
      text: 'Hello! I am your Election Assistant. Ask me a question about voter registration, forms, or the election process!'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Simulate slight delay for agent response
    setTimeout(() => {
      const responseText = getChatResponse(userMsg.text);
      const agentMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        text: responseText
      };
      setMessages(prev => [...prev, agentMsg]);
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  // Basic function to safely render bold markdown-style text from our responses
  const renderMessageText = (text: string) => {
    const parts = text.split(/\\*\\*(.*?)\\*\\*/g);
    return parts.map((part, i) =>
      i % 2 === 1 ? <strong key={i}>{part}</strong> : part
    );
  };

  return (
    <div className="chat-widget">
      {isOpen ? (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-title">
              <MessageSquare size={20} />
              <span>Election Assistant</span>
            </div>
            <button className="close-button" onClick={toggleChat} aria-label="Close chat">
              <X size={20} />
            </button>
          </div>

          <div className="chat-body">
            {messages.map(msg => (
              <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
                {renderMessageText(msg.text)}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              placeholder="Type your question here..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className="send-button" onClick={handleSend} aria-label="Send message">
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button className="chat-toggle-button" onClick={toggleChat} aria-label="Open chat assistant">
          <MessageSquare size={24} />
          <span className="chat-toggle-text">Your Election Assistant</span>
        </button>
      )}
    </div>
  );
};

export default ChatAssistant;
