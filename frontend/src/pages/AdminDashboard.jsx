import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from '../lib/axios';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [allBookings, setAllBookings] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Subject form state
  const [newSubject, setNewSubject] = useState('');
  const [subjectLoading, setSubjectLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, recentRes, usersRes, bookingsRes, subjectsRes] = await Promise.all([
        axios.get('/api/admin/stats'),
        axios.get('/api/admin/recent-users'),
        axios.get('/api/admin/all-users'),
        axios.get('/api/admin/all-bookings'),
        axios.get('/api/admin/subjects')
      ]);
      setStats(statsRes.data);
      setRecentUsers(recentRes.data);
      setAllUsers(usersRes.data);
      setAllBookings(bookingsRes.data);
      setSubjects(subjectsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSubject = async (e) => {
    e.preventDefault();
    if (!newSubject.trim()) return;
    setSubjectLoading(true);
    try {
      const res = await axios.post('/api/admin/subjects', { name: newSubject });
      setSubjects([...subjects, res.data].sort((a, b) => a.name.localeCompare(b.name)));
      setNewSubject('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add subject');
    } finally {
      setSubjectLoading(false);
    }
  };

  const handleDeleteSubject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this subject?')) return;
    try {
      await axios.delete(`/api/admin/subjects/${id}`);
      setSubjects(subjects.filter(s => s.id !== id));
    } catch (err) {
      alert('Failed to delete subject');
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center animate-fade-in">
        <svg className="w-24 h-24 text-red-400 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Access Denied</h1>
        <p className="text-gray-500 max-w-md">You do not have the required permissions to view the admin dashboard.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleBadge = (role) => {
    switch(role) {
      case 'teacher': return 'bg-purple-100 text-purple-700';
      case 'student': return 'bg-blue-100 text-blue-700';
      case 'admin': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto mt-4 md:mt-8 animate-fade-in px-4 md:px-0">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">Live platform overview and management.</p>
        </div>
        <div className="bg-red-50 text-red-600 font-bold px-4 py-2 rounded-lg border border-red-200 text-sm w-fit">
          ⚙️ Superadmin
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto space-x-2 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 mb-8 scrollbar-hide">
        {['overview', 'subjects', 'users', 'bookings'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm capitalize whitespace-nowrap transition-all ${activeTab === tab ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="animate-fade-in">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">Users</p>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">{stats?.total_users || 0}</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">Teachers</p>
              <h3 className="text-2xl md:text-3xl font-extrabold text-purple-600">{stats?.total_teachers || 0}</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">Students</p>
              <h3 className="text-2xl md:text-3xl font-extrabold text-blue-600">{stats?.total_students || 0}</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">Bookings</p>
              <h3 className="text-2xl md:text-3xl font-extrabold text-green-600">{stats?.total_bookings || 0}</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">Pending</p>
              <h3 className="text-2xl md:text-3xl font-extrabold text-yellow-600">{stats?.pending_bookings || 0}</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">Revenue</p>
              <h3 className="text-2xl md:text-3xl font-extrabold text-primary">${stats?.total_revenue || 0}</h3>
            </div>
          </div>

          {/* Recent Registrations */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 text-lg mb-6">Recent Signups</h3>
            {recentUsers.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">No users yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentUsers.map(u => (
                  <div key={u.id} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-gray-900 font-bold text-sm">
                        {u.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{u.name}</p>
                        <p className="text-xs text-gray-500">{u.email}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${getRoleBadge(u.role)}`}>
                      {u.role}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: SUBJECTS */}
      {activeTab === 'subjects' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h3 className="font-bold text-gray-900 text-lg mb-2">Add New Subject</h3>
              <p className="text-sm text-gray-500 mb-6">Create a new subject category for teachers to use.</p>
              <form onSubmit={handleAddSubject}>
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Subject Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Computer Science"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={subjectLoading}
                  className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-xl transition-all shadow-sm text-sm disabled:opacity-60"
                >
                  {subjectLoading ? 'Adding...' : 'Add Subject'}
                </button>
              </form>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 text-lg mb-6">Manage Subjects ({subjects.length})</h3>
              {subjects.length === 0 ? (
                <div className="text-center py-10 border-2 border-dashed border-gray-100 rounded-xl">
                  <p className="text-gray-400 font-medium">No subjects found.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {subjects.map(s => (
                    <div key={s.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-gray-300 hover:shadow-md transition-all group">
                      <span className="font-bold text-gray-700">{s.name}</span>
                      <button 
                        onClick={() => handleDeleteSubject(s.id)}
                        className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100"
                        title="Delete Subject"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: USERS */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 text-lg">All Registered Users ({allUsers.length})</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">User</th>
                  <th className="py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Email</th>
                  <th className="py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Role</th>
                  <th className="py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {allUsers.map(u => (
                  <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-100 to-gray-200 flex items-center justify-center text-gray-600 font-bold text-xs">
                          {u.name?.charAt(0)}
                        </div>
                        <span className="font-bold text-gray-900 text-sm">{u.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">{u.email}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${getRoleBadge(u.role)}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-500">
                      {new Date(u.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-900 text-lg">All Platform Bookings ({allBookings.length})</h3>
          </div>
          {allBookings.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">No bookings on the platform yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Student</th>
                    <th className="py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Teacher</th>
                    <th className="py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Subject / Type</th>
                    <th className="py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Amount</th>
                    <th className="py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {allBookings.map(b => (
                    <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-gray-900 text-sm">{b.student?.name || '-'}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-medium text-gray-700 text-sm">{b.teacher?.name || '-'}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm font-semibold text-gray-800">{b.subject?.name || '-'}</div>
                        <div className="text-xs text-gray-500 capitalize">{b.type}</div>
                      </td>
                      <td className="py-4 px-6 text-sm font-extrabold text-gray-900">${b.total_amount}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${getStatusColor(b.status)}`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
