import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="animate-fade-in -mx-4 -mt-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gray-900 pt-12 pb-20 md:pt-16 md:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] md:w-[1000px] h-[300px] md:h-[500px] bg-primary/30 rounded-full blur-[80px] md:blur-[120px] mix-blend-overlay"></div>
        <div className="absolute bottom-0 right-0 w-[400px] md:w-[800px] h-[300px] md:h-[600px] bg-purple-500/20 rounded-full blur-[80px] md:blur-[100px] mix-blend-overlay"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-3 py-1 md:px-4 md:py-1.5 mb-6 md:mb-8 border border-white/20 backdrop-blur-sm">
            <span className="bg-primary text-white text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">New</span>
            <span className="text-xs md:text-sm font-medium text-gray-200">Interactive Live Classes</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-5 md:mb-8 leading-tight">
            Master Any Subject with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
              Expert Tutors
            </span>
          </h1>
          
          <p className="mt-2 text-base md:text-xl text-gray-300 max-w-2xl mx-auto mb-8 md:mb-10 font-light px-4">
            Connect with top-rated teachers worldwide. Book personalized 1-on-1 sessions and learn in virtual classrooms.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 px-4">
            <Link to="/search" className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white text-base md:text-lg font-bold py-3.5 md:py-4 px-8 md:px-10 rounded-2xl shadow-[0_0_40px_rgba(170,59,255,0.4)] hover:-translate-y-1 transition-all duration-300 text-center active:scale-95">
              Find a Tutor
            </Link>
            <Link to="/register" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md text-base md:text-lg font-bold py-3.5 md:py-4 px-8 md:px-10 rounded-2xl hover:-translate-y-1 transition-all duration-300 text-center active:scale-95">
              Become a Tutor
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 md:py-24 bg-white relative px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Why Choose TutorConnect?</h2>
            <p className="mt-3 text-sm md:text-lg text-gray-500 max-w-2xl mx-auto">Everything you need to accelerate your learning.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-8 hover:-translate-y-2 transition-transform duration-300 border border-gray-100 group">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 text-blue-600 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">Smart Discovery</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Search tutors by subject, price, and rating to find your perfect match.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-8 hover:-translate-y-2 transition-transform duration-300 border border-gray-100 group">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-100 text-primary rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">Live Video Classes</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Join high-quality video sessions with chat and screen sharing.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-8 hover:-translate-y-2 transition-transform duration-300 border border-gray-100 group">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-green-100 text-green-600 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">Secure Payments</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Book with confidence using our secure checkout system.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA */}
      <div className="bg-gray-50 py-14 md:py-20 border-t border-gray-100 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 md:mb-6">Ready to start learning?</h2>
          <p className="text-base md:text-lg text-gray-600 mb-8 md:mb-10">Join thousands of students and teachers on TutorConnect.</p>
          <Link to="/register" className="inline-block bg-gray-900 hover:bg-black text-white text-base md:text-lg font-bold py-3.5 md:py-4 px-10 md:px-12 rounded-2xl shadow-xl hover:-translate-y-1 transition-all duration-300 active:scale-95">
            Create Free Account
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 text-gray-400 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="col-span-2 md:col-span-1">
              <Link to="/" className="flex items-center space-x-2 text-white mb-4 md:mb-6">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center">
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
                </div>
                <span className="text-lg md:text-xl font-bold tracking-tight">TutorConnect</span>
              </Link>
              <p className="text-sm">Empowering students worldwide to achieve their academic goals through personalized tutoring.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/search" className="hover:text-primary transition-colors">Find Tutors</Link></li>
                <li><Link to="/register" className="hover:text-primary transition-colors">Become a Tutor</Link></li>
                <li><Link to="#" className="hover:text-primary transition-colors">Live Classes</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="#" className="hover:text-primary transition-colors">Help Center</Link></li>
                <li><Link to="#" className="hover:text-primary transition-colors">Blog</Link></li>
                <li><Link to="#" className="hover:text-primary transition-colors">Success Stories</Link></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm">
            <p>&copy; {new Date().getFullYear()} TutorConnect. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">GitHub</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
