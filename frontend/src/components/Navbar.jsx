import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from '../lib/axios';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (user) {
      fetchNotifications();
      // Poll every 30 seconds for new notifications
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  // Close notifications dropdown when route changes
  useEffect(() => {
    setShowNotifications(false);
  }, [location.pathname]);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get('/api/notifications');
      setNotifications(res.data.notifications);
      setUnreadCount(res.data.unread_count);
    } catch (err) {
      console.error(err);
    }
  };

  const markAsRead = async (id) => {
    try {
      await axios.put(`/api/notifications/${id}/read`);
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.put('/api/notifications/read-all');
      fetchNotifications();
      setShowNotifications(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-primary to-purple-400 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              TC
            </div>
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">TutorConnect</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            <Link to="/search" className="px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm">
              Find Tutors
            </Link>
            
            {user ? (
              <>
                <Link to="/dashboard" className="px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  Dashboard
                </Link>
                <Link to="/bookings" className="px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  Bookings
                </Link>
                <Link to="/messages" className="px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  Messages
                </Link>
                {user.role === 'teacher' && (
                  <Link to="/teacher/profile" className="px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    My Profile
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin/dashboard" className="px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    Admin
                  </Link>
                )}
                
                <div className="w-px h-6 bg-gray-200 mx-2"></div>
                
                {/* Notifications Bell */}
                <div className="relative">
                  <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 text-gray-500 hover:text-primary hover:bg-gray-100 rounded-full transition-colors relative focus:outline-none"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                    )}
                  </button>

                  {/* Notifications Dropdown */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fade-in">
                      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <h3 className="font-bold text-gray-900">Notifications</h3>
                        {unreadCount > 0 && (
                          <button onClick={markAllAsRead} className="text-xs text-primary font-semibold hover:underline">
                            Mark all read
                          </button>
                        )}
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <p className="text-gray-400 text-sm text-center py-6">No notifications.</p>
                        ) : (
                          notifications.map(n => (
                            <div 
                              key={n.id} 
                              onClick={() => {
                                if (!n.read_at) markAsRead(n.id);
                                navigate('/dashboard');
                                setShowNotifications(false);
                              }}
                              className={`p-4 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors ${!n.read_at ? 'bg-primary/5' : ''}`}
                            >
                              <p className="text-sm font-bold text-gray-900 mb-1">{n.data.title}</p>
                              <p className="text-xs text-gray-600 line-clamp-2">{n.data.message}</p>
                              <p className="text-[10px] text-gray-400 mt-2">
                                {new Date(n.created_at).toLocaleDateString()}
                              </p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <span className="text-sm text-gray-500 font-medium ml-2">Hi, {user.name}</span>
                <button 
                  onClick={handleLogout}
                  className="ml-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold rounded-lg text-sm transition-colors border border-red-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  Login
                </Link>
                <Link to="/register" className="ml-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg text-sm transition-colors shadow-sm">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)} 
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg relative"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              )}
            </svg>
            {unreadCount > 0 && !menuOpen && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2 pt-4 space-y-2">
            <Link to="/search" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors">
              Find Tutors
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Dashboard
                </Link>
                <Link to="/bookings" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Bookings
                </Link>
                <Link to="/messages" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Messages
                </Link>
                {user.role === 'teacher' && (
                  <Link to="/teacher/profile" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    My Profile
                  </Link>
                )}
                <div className="px-4 py-2 text-gray-500 text-sm">
                  Notifications ({unreadCount} new)
                </div>
                <button 
                  onClick={() => { setMenuOpen(false); handleLogout(); }}
                  className="w-full text-left px-4 py-2 text-red-600 font-medium rounded-lg hover:bg-red-50 transition-colors"
                >
                  Logout ({user.name})
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-gray-600 hover:text-primary font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-primary font-semibold rounded-lg hover:bg-gray-50 transition-colors">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
