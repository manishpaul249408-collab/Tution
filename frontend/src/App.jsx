import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import TeacherProfile from './pages/TeacherProfile';
import SearchTeachers from './pages/SearchTeachers';
import BookingsList from './pages/BookingsList';
import LiveClassRoom from './pages/LiveClassRoom';
import PaymentCheckout from './pages/PaymentCheckout';
import AdminDashboard from './pages/AdminDashboard';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Messages from './pages/Messages';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-50 via-gray-100 to-gray-200">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/search" element={<SearchTeachers />} />
              
              {/* Private Routes */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/teacher/profile" element={<TeacherProfile />} />
              <Route path="/bookings" element={<BookingsList />} />
              <Route path="/live-class/:sessionId?" element={<LiveClassRoom />} />
              <Route path="/checkout/:bookingId?" element={<PaymentCheckout />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/messages" element={<Messages />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
