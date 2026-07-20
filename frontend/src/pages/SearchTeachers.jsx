import React, { useState, useEffect } from 'react';
import axios from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const SearchTeachers = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [bookingType, setBookingType] = useState('demo');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState('');
  const [filters, setFilters] = useState({
    subject: '',
    max_price: '',
    min_rating: '',
  });

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      // Only send non-empty params
      const params = {};
      if (filters.subject) params.subject = filters.subject;
      if (filters.max_price) params.max_price = filters.max_price;
      if (filters.min_rating) params.min_rating = filters.min_rating;
      
      const res = await axios.get('/api/teachers', { params });
      setTeachers(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTeachers();
  };

  const handleBookTeacher = async (teacher) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedTeacher(teacher);
  };

  const confirmBooking = async () => {
    if (!selectedTeacher) return;
    setBookingLoading(true);
    try {
      const amount = bookingType === 'demo' ? 0 : (selectedTeacher.teacher_profile?.hourly_rate || 0);
      await axios.post('/api/bookings', {
        teacher_id: selectedTeacher.id,
        subject_id: selectedTeacher.subjects?.[0]?.id || 1,
        type: bookingType,
        total_amount: amount,
      });
      setBookingSuccess(`Booking sent to ${selectedTeacher.name}! They will accept shortly.`);
      setSelectedTeacher(null);
      setTimeout(() => setBookingSuccess(''), 4000);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-4 md:mt-8 animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Find a Tutor</h1>
        <p className="text-gray-500 mt-1 text-sm md:text-base">Discover expert teachers in any subject.</p>
      </div>

      {/* Success Message */}
      {bookingSuccess && (
        <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 font-medium text-sm border border-green-200 animate-fade-in">
          ✅ {bookingSuccess}
        </div>
      )}

      {/* Search Filters - Mobile Friendly */}
      <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <form onSubmit={handleSearch} className="space-y-3 md:space-y-0 md:grid md:grid-cols-4 md:gap-4 md:items-end">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Subject</label>
            <input 
              type="text" 
              placeholder="e.g. Math, Physics..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
              value={filters.subject}
              onChange={(e) => setFilters({...filters, subject: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Max Rate ($/hr)</label>
            <input 
              type="number" 
              placeholder="e.g. 30"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
              value={filters.max_price}
              onChange={(e) => setFilters({...filters, max_price: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Min Rating</label>
            <select 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
              value={filters.min_rating}
              onChange={(e) => setFilters({...filters, min_rating: e.target.value})}
            >
              <option value="">Any</option>
              <option value="3">3.0 & up</option>
              <option value="4">4.0 & up</option>
              <option value="4.5">4.5 & up</option>
            </select>
          </div>
          <div>
            <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3 rounded-xl transition-all shadow-sm text-sm">
              🔍 Search
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : teachers.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 md:p-16 shadow-sm border border-gray-100 text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <h3 className="text-xl font-bold text-gray-700 mb-2">No Tutors Found</h3>
          <p className="text-gray-500 text-sm">Try adjusting your filters or register as a teacher to be listed here!</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4 font-medium">{teachers.length} tutor{teachers.length !== 1 ? 's' : ''} found</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {teachers.map(teacher => (
              <div key={teacher.id} className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col group">
                {/* Teacher Header */}
                <div className="flex items-center space-x-3 mb-3">
                  <div className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-gradient-to-tr from-primary to-purple-400 p-0.5 flex-shrink-0">
                    <div className="h-full w-full bg-white rounded-full flex items-center justify-center text-primary font-bold text-lg md:text-xl">
                      {teacher.name?.charAt(0)}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900 text-base md:text-lg group-hover:text-primary transition-colors truncate">{teacher.name}</h3>
                    <div className="flex items-center text-sm text-yellow-500 font-medium">
                      ★ {teacher.teacher_profile?.rating_avg || 'New'}
                    </div>
                  </div>
                </div>
                
                {/* Headline */}
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{teacher.teacher_profile?.headline || 'Available for tutoring'}</p>
                
                {/* Bio Preview */}
                {teacher.teacher_profile?.bio && (
                  <p className="text-xs text-gray-400 mb-3 line-clamp-2">{teacher.teacher_profile.bio}</p>
                )}

                {/* Subjects */}
                <div className="flex flex-wrap gap-1.5 mb-4 flex-grow">
                  {teacher.subjects?.length > 0 ? (
                    teacher.subjects.map(sub => (
                      <span key={sub.id || sub.name} className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-xs font-semibold">
                        {sub.name}
                      </span>
                    ))
                  ) : (
                    <span className="bg-gray-100 text-gray-500 px-2.5 py-0.5 rounded-full text-xs font-semibold">General</span>
                  )}
                </div>
                
                {/* Price + Book Button */}
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                  <div className="text-gray-900 font-bold text-lg">
                    ${teacher.teacher_profile?.hourly_rate || '0'} <span className="text-gray-400 text-xs font-normal">/hr</span>
                  </div>
                  <button 
                    onClick={() => handleBookTeacher(teacher)}
                    className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors active:scale-95"
                  >
                    Book Class
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Booking Modal */}
      {selectedTeacher && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-in">
          <div className="bg-white w-full md:max-w-md rounded-t-3xl md:rounded-3xl p-6 md:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Book a Class</h2>
              <button onClick={() => setSelectedTeacher(null)} className="text-gray-400 hover:text-gray-600 p-1">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            {/* Teacher Info */}
            <div className="flex items-center space-x-4 mb-6 p-4 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white font-bold">
                {selectedTeacher.name?.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-gray-900">{selectedTeacher.name}</p>
                <p className="text-sm text-gray-500">{selectedTeacher.teacher_profile?.headline || 'Tutor'}</p>
              </div>
            </div>

            {/* Booking Type */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Session Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setBookingType('demo')}
                  className={`p-4 rounded-xl border-2 text-center transition-all ${bookingType === 'demo' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
                >
                  <p className="font-bold text-sm">Demo Class</p>
                  <p className="text-xs mt-1 opacity-70">Free trial</p>
                </button>
                <button
                  onClick={() => setBookingType('regular')}
                  className={`p-4 rounded-xl border-2 text-center transition-all ${bookingType === 'regular' ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
                >
                  <p className="font-bold text-sm">Regular</p>
                  <p className="text-xs mt-1 opacity-70">${selectedTeacher.teacher_profile?.hourly_rate || '0'}/hr</p>
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-6">
              <span className="font-semibold text-gray-700">Total</span>
              <span className="text-2xl font-extrabold text-gray-900">
                {bookingType === 'demo' ? 'FREE' : `$${selectedTeacher.teacher_profile?.hourly_rate || '0'}`}
              </span>
            </div>

            {/* Confirm */}
            <button
              onClick={confirmBooking}
              disabled={bookingLoading}
              className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-xl transition-all disabled:opacity-60 active:scale-[0.98] text-base"
            >
              {bookingLoading ? 'Sending Request...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchTeachers;
