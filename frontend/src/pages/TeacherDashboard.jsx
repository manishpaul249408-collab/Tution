import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from '../lib/axios';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await axios.get('/api/bookings');
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleAccept = async (id) => {
    try {
      await axios.put(`/api/bookings/${id}/status`, { status: 'accepted' });
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDecline = async (id) => {
    try {
      await axios.put(`/api/bookings/${id}/status`, { status: 'cancelled' });
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const acceptedBookings = bookings.filter(b => b.status === 'accepted');
  const completedBookings = bookings.filter(b => b.status === 'completed');
  const totalEarnings = completedBookings.reduce((sum, b) => sum + parseFloat(b.total_amount || 0), 0);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 text-white mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold mb-2">Welcome, {user?.name}! 👨‍🏫</h1>
          <p className="text-gray-300 text-lg">Manage your classes and grow your teaching business.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
          <p className="text-gray-500 text-sm font-medium mb-1">Pending Requests</p>
          <h3 className="text-3xl font-extrabold text-yellow-600">{pendingBookings.length}</h3>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
          <p className="text-gray-500 text-sm font-medium mb-1">Upcoming Classes</p>
          <h3 className="text-3xl font-extrabold text-blue-600">{acceptedBookings.length}</h3>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
          <p className="text-gray-500 text-sm font-medium mb-1">Completed</p>
          <h3 className="text-3xl font-extrabold text-green-600">{completedBookings.length}</h3>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
          <p className="text-gray-500 text-sm font-medium mb-1">Total Earnings</p>
          <h3 className="text-3xl font-extrabold text-primary">${totalEarnings.toFixed(2)}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pending Requests */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Pending Requests
                {pendingBookings.length > 0 && (
                  <span className="ml-2 bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full">{pendingBookings.length}</span>
                )}
              </h2>
            </div>
            {pendingBookings.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <p className="font-medium">All caught up!</p>
                <p className="text-sm mt-1">No pending booking requests.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingBookings.map(booking => (
                  <div key={booking.id} className="flex items-center justify-between p-4 rounded-xl bg-yellow-50 border border-yellow-100">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-yellow-200 text-yellow-800 flex items-center justify-center font-bold text-sm">
                        {booking.student?.name?.charAt(0) || 'S'}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{booking.student?.name}</p>
                        <p className="text-sm text-gray-500">{booking.subject?.name || 'Subject'} • {booking.type} • ${booking.total_amount}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button onClick={() => handleAccept(booking.id)} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                        Accept
                      </button>
                      <button onClick={() => handleDecline(booking.id)} className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition-colors border border-red-200">
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Classes */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Upcoming Classes</h2>
              <Link to="/bookings" className="text-primary text-sm font-semibold hover:underline">View All →</Link>
            </div>
            {acceptedBookings.length === 0 ? (
              <p className="text-center py-8 text-gray-400 font-medium">No upcoming classes scheduled.</p>
            ) : (
              <div className="space-y-4">
                {acceptedBookings.slice(0, 3).map(booking => (
                  <div key={booking.id} className="flex items-center justify-between p-4 rounded-xl bg-blue-50 border border-blue-100">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-blue-200 text-blue-800 flex items-center justify-center font-bold text-sm">
                        {booking.student?.name?.charAt(0) || 'S'}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{booking.student?.name}</p>
                        <p className="text-sm text-gray-500">{booking.subject?.name || 'Subject'} • ${booking.total_amount}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Link 
                        to="/messages" 
                        state={{ contactId: booking.student_id, contactName: booking.student?.name, contactRole: 'student' }}
                        className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center"
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                        Message
                      </Link>
                      <Link to={`/live-class/${booking.id}`} className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                        Start Class
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link to="/teacher/profile" className="block w-full text-center bg-primary hover:bg-primary-hover text-white font-semibold py-3 rounded-xl transition-colors">
                ✏️ Edit My Profile
              </Link>
              <Link to="/bookings" className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 rounded-xl transition-colors">
                📋 All Bookings
              </Link>
            </div>
          </div>

          {/* Earnings Card */}
          <div className="bg-gradient-to-br from-primary to-purple-600 rounded-2xl p-6 text-white">
            <h3 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-2">Total Earnings</h3>
            <p className="text-4xl font-extrabold">${totalEarnings.toFixed(2)}</p>
            <p className="text-sm text-white/60 mt-2">From {completedBookings.length} completed session{completedBookings.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
