import React, { useState, useEffect, useRef } from 'react';
import axios from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';

const Messages = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [contacts, setContacts] = useState([]);
  const [activeContact, setActiveContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  // If a user clicks "Message Tutor" from the dashboard, it passes state
  const initialContactId = location.state?.contactId;

  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    if (activeContact) {
      fetchMessages(activeContact.id);
      // Mark as read locally
      setContacts(prev => prev.map(c => c.id === activeContact.id ? { ...c, unread_count: 0 } : c));
    }
  }, [activeContact]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchContacts = async () => {
    try {
      const res = await axios.get('/api/messages/contacts');
      let fetchedContacts = res.data;
      
      // If we navigated here with a specific contact in mind but they aren't in our history yet
      if (initialContactId && !fetchedContacts.find(c => c.id === initialContactId)) {
        // Just inject a dummy contact object to allow starting the chat
        fetchedContacts = [{ id: initialContactId, name: location.state?.contactName || 'New Chat', role: location.state?.contactRole || 'User', unread_count: 0 }, ...fetchedContacts];
      }
      
      setContacts(fetchedContacts);
      
      if (initialContactId) {
        setActiveContact(fetchedContacts.find(c => c.id === initialContactId));
      } else if (fetchedContacts.length > 0) {
        setActiveContact(fetchedContacts[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (contactId) => {
    try {
      const res = await axios.get(`/api/messages/${contactId}`);
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeContact) return;

    const tempMessage = {
      id: Date.now(),
      sender_id: user.id,
      receiver_id: activeContact.id,
      message: newMessage,
      created_at: new Date().toISOString(),
    };

    setMessages([...messages, tempMessage]);
    setNewMessage('');

    try {
      await axios.post('/api/messages', {
        receiver_id: activeContact.id,
        message: tempMessage.message,
      });
      // Optionally re-fetch to get real DB IDs
      // fetchMessages(activeContact.id);
    } catch (err) {
      console.error(err.response?.data || err);
      alert(err.response?.data?.message || 'Failed to send message');
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-4 md:mt-8 px-4 md:px-0 h-[calc(100vh-120px)] animate-fade-in">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex h-full">
        
        {/* Sidebar: Contacts */}
        <div className="w-1/3 md:w-1/4 border-r border-gray-100 flex flex-col bg-gray-50/50">
          <div className="p-4 md:p-6 border-b border-gray-100 bg-white">
            <h2 className="text-lg md:text-xl font-bold text-gray-900">Messages</h2>
          </div>
          <div className="overflow-y-auto flex-grow">
            {contacts.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-10 px-4">No conversations yet.</p>
            ) : (
              contacts.map(contact => (
                <button
                  key={contact.id}
                  onClick={() => setActiveContact(contact)}
                  className={`w-full text-left p-4 md:p-5 border-b border-gray-100 flex items-center space-x-3 transition-colors ${activeContact?.id === contact.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'hover:bg-gray-50 border-l-4 border-l-transparent'}`}
                >
                  <div className="relative">
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-sm md:text-base ${activeContact?.id === contact.id ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
                      {contact.name?.charAt(0)}
                    </div>
                    {contact.unread_count > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                        {contact.unread_count}
                      </span>
                    )}
                  </div>
                  <div className="hidden md:block overflow-hidden">
                    <h3 className={`font-bold text-sm truncate ${activeContact?.id === contact.id ? 'text-primary' : 'text-gray-900'}`}>{contact.name}</h3>
                    <p className="text-xs text-gray-500 capitalize">{contact.role}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="w-2/3 md:w-3/4 flex flex-col bg-white">
          {activeContact ? (
            <>
              {/* Chat Header */}
              <div className="p-4 md:p-6 border-b border-gray-100 flex items-center space-x-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-tr from-primary to-purple-400 p-0.5">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-primary font-bold text-sm md:text-base">
                    {activeContact.name?.charAt(0)}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-base md:text-lg">{activeContact.name}</h3>
                  <p className="text-xs md:text-sm text-gray-500 capitalize">{activeContact.role}</p>
                </div>
              </div>

              {/* Messages Container */}
              <div className="flex-grow overflow-y-auto p-4 md:p-6 space-y-4 bg-gray-50/30">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400">
                    <svg className="w-12 h-12 mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                    <p className="text-sm">Say hello to start the conversation!</p>
                  </div>
                ) : (
                  messages.map(msg => {
                    const isMe = msg.sender_id === user.id;
                    return (
                      <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-5 py-3 ${isMe ? 'bg-primary text-white rounded-br-sm' : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>
                          <p className="text-sm md:text-base leading-relaxed">{msg.message}</p>
                          <p className={`text-[10px] mt-1 ${isMe ? 'text-primary-200' : 'text-gray-400'}`}>
                            {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-100">
                <form onSubmit={sendMessage} className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-grow px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                  />
                  <button 
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="bg-primary hover:bg-primary-hover text-white p-3.5 rounded-2xl transition-all shadow-sm disabled:opacity-50 disabled:hover:bg-primary flex-shrink-0"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <svg className="w-16 h-16 mb-4 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path></svg>
              <h3 className="text-xl font-bold text-gray-300">Your Messages</h3>
              <p className="text-sm mt-2">Select a conversation to start chatting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
