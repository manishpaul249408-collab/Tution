import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from '../lib/axios';
import { JitsiMeeting } from '@jitsi/react-sdk';

const LiveClassRoom = () => {
  const { sessionId: bookingId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [inCall, setInCall] = useState(false);

  useEffect(() => {
    const fetchBooking = async () => {
      if (!bookingId) {
        setError('No class ID provided.');
        setLoading(false);
        return;
      }
      
      try {
        const res = await axios.get(`/api/bookings/${bookingId}`);
        const b = res.data;
        
        if (b.status !== 'accepted') {
          setError('This class has not been accepted yet or is already completed.');
        } else {
          setBooking(b);
        }
      } catch (err) {
        console.error(err);
        setError('Could not access this class. It may not exist or you are not authorized.');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center animate-fade-in px-4">
        <div className="w-20 h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
        <p className="text-gray-500 mb-6">{error}</p>
        <button onClick={() => navigate('/dashboard')} className="bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-xl font-bold transition-colors">
          Return to Dashboard
        </button>
      </div>
    );
  }

  // Pre-join screen
  if (!inCall) {
    const isTeacher = user?.role === 'teacher';
    const otherPersonName = isTeacher ? booking?.student?.name : booking?.teacher?.name;
    const roleText = isTeacher ? 'Student' : 'Tutor';

    return (
      <div className="max-w-4xl mx-auto mt-8 px-4 animate-fade-in">
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            <div className="relative z-10">
              <span className="bg-primary/20 text-primary-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-primary/30 mb-4 inline-block">
                Virtual Classroom
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-2">{booking?.subject?.name || 'General Study'} Session</h1>
              <p className="text-gray-300">Ready to start learning?</p>
            </div>
          </div>

          {/* Details */}
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-10">
              {/* You */}
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-purple-400 p-1 mx-auto mb-3 shadow-md">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-primary font-bold text-2xl">
                    {user?.name?.charAt(0)}
                  </div>
                </div>
                <h3 className="font-bold text-gray-900">{user?.name}</h3>
                <p className="text-sm text-gray-500 capitalize">You ({user?.role})</p>
              </div>

              {/* Connecting Line */}
              <div className="hidden md:flex flex-col items-center justify-center w-32 relative">
                <div className="w-full h-px bg-gray-200 absolute top-1/2 -translate-y-1/2"></div>
                <div className="bg-white border border-gray-200 rounded-full p-2 relative z-10 text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
              </div>
              <div className="md:hidden text-gray-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"></path></svg>
              </div>

              {/* Other Person */}
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300 p-1 mx-auto mb-3">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-gray-600 font-bold text-2xl">
                    {otherPersonName?.charAt(0)}
                  </div>
                </div>
                <h3 className="font-bold text-gray-900">{otherPersonName}</h3>
                <p className="text-sm text-gray-500">{roleText}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
                By joining this class, you will enter a live video session. Ensure your microphone and camera are working properly.
              </p>
              <button 
                onClick={() => setInCall(true)}
                className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-extrabold text-lg transition-all shadow-[0_0_20px_rgba(170,59,255,0.3)] hover:-translate-y-1 active:scale-95 w-full md:w-auto"
              >
                🎥 Join Video Call
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Jitsi Call UI
  return (
    <div className="w-full h-[calc(100vh-80px)] -mt-4 bg-black animate-fade-in rounded-xl overflow-hidden relative">
      <JitsiMeeting
        domain="meet.jit.si"
        roomName={`TutorConnect-Class-${bookingId}-${booking?.subject?.name?.replace(/[^a-zA-Z0-9]/g, '') || 'General'}`}
        configOverwrite={{
          startWithAudioMuted: false,
          disableModeratorIndicator: true,
          startScreenSharing: true,
          enableEmailInStats: false,
          prejoinPageEnabled: false,
        }}
        interfaceConfigOverwrite={{
          DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
          SHOW_JITSI_WATERMARK: false,
          SHOW_PROMOTIONAL_CLOSE_PAGE: false,
        }}
        userInfo={{
          displayName: user?.name
        }}
        onApiReady={(externalApi) => {
          // You could hook into Jitsi events here if needed
        }}
        getIFrameRef={(iframeRef) => {
          iframeRef.style.height = '100%';
          iframeRef.style.width = '100%';
        }}
      />
      
      {/* Overlay Leave Button */}
      <div className="absolute top-4 left-4 z-50">
        <button 
          onClick={() => navigate('/dashboard')}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg flex items-center space-x-2 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          <span>End Class</span>
        </button>
      </div>
    </div>
  );
};

export default LiveClassRoom;
