import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from '../lib/axios';

const TeacherProfile = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    headline: '',
    bio: '',
    hourly_rate: '',
    experience_years: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user?.id) {
      axios.get(`/api/teachers/${user.id}`).then(res => {
        const profile = res.data?.teacher_profile;
        if (profile) {
          setFormData({
            headline: profile.headline || '',
            bio: profile.bio || '',
            hourly_rate: profile.hourly_rate || '',
            experience_years: profile.experience_years || '',
          });
        }
      }).catch(err => console.error(err));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      await axios.put('/api/teacher/profile', formData);
      setMessage('Profile updated successfully! 🎉');
    } catch (error) {
      console.error(error);
      setMessage('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white/60 backdrop-blur-xl p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 mt-12 animate-fade-in">
      <div className="flex items-center space-x-4 mb-8 pb-6 border-b border-gray-100">
        <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-primary to-purple-400 p-1 shadow-lg flex-shrink-0">
          <div className="h-full w-full bg-white rounded-full flex items-center justify-center text-primary font-bold text-2xl">
            {user?.name?.charAt(0) || 'T'}
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Teacher Profile</h2>
          <p className="text-gray-500 mt-1">Manage your public information and rates.</p>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-xl mb-6 font-medium text-sm transition-all duration-300 ${message.includes('success') ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {message}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-primary">Professional Headline</label>
          <input 
            type="text" 
            name="headline"
            className="w-full px-5 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary focus:bg-white outline-none transition-all duration-300 placeholder:text-gray-400"
            value={formData.headline}
            onChange={handleChange}
            placeholder="e.g. Expert Math & Physics Tutor"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-primary">Hourly Rate ($)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
              <input 
                type="number" 
                name="hourly_rate"
                className="w-full pl-9 pr-5 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary focus:bg-white outline-none transition-all duration-300"
                value={formData.hourly_rate}
                onChange={handleChange}
                placeholder="25.00"
              />
            </div>
          </div>
          
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-primary">Years of Experience</label>
            <input 
              type="number" 
              name="experience_years"
              className="w-full px-5 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary focus:bg-white outline-none transition-all duration-300"
              value={formData.experience_years}
              onChange={handleChange}
              placeholder="5"
            />
          </div>
        </div>

        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-primary">About Me (Bio)</label>
          <textarea 
            name="bio"
            rows="5"
            className="w-full px-5 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary focus:bg-white outline-none transition-all duration-300 placeholder:text-gray-400 resize-none"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Tell students about your teaching style, background, and what makes your classes unique..."
          ></textarea>
        </div>
        
        <div className="pt-4 flex justify-end">
          <button 
            type="submit" 
            disabled={loading}
            className="bg-primary hover:bg-primary-hover text-white font-bold py-3 px-8 rounded-xl shadow-[0_4px_14px_0_rgba(170,59,255,0.39)] hover:shadow-[0_6px_20px_rgba(170,59,255,0.23)] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <span>Saving...</span>
              </span>
            ) : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TeacherProfile;
