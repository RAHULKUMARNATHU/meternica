import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, LogOut, Calendar, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [queries, setQueries] = useState([]);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('meternica_current_user') || 'null');
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);

    const allBookings = JSON.parse(localStorage.getItem('meternica_bookings') || '[]');
    const userBookings = allBookings.filter(b => b.email === currentUser.email);
    setBookings(userBookings);

    const allQueries = JSON.parse(localStorage.getItem('meternica_queries') || '[]');
    const userQueries = allQueries.filter(q => q.email === currentUser.email);
    setQueries(userQueries);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('meternica_current_user');
    toast({
      title: "Logged Out",
      description: "You've been successfully logged out.",
    });
    navigate('/');
  };

  if (!user) return null;

  return (
    <>
      <Helmet>
        <title>Dashboard - Meternica</title>
        <meta name="description" content="Manage your Meternica bookings and care sessions from your personal dashboard." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50">
        <nav className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2">
                <Heart className="w-8 h-8 text-pink-400 fill-pink-400" />
                <span className="text-2xl font-bold text-gradient">Meternica</span>
              </Link>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                className="border-pink-300 text-pink-600 hover:bg-pink-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold mb-2">Welcome, {user.name}! 💕</h1>
            <p className="text-gray-600 mb-12">Here's an overview of your care journey</p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="w-6 h-6 text-pink-500" />
                  <h2 className="text-2xl font-bold">My Bookings</h2>
                </div>
                
                {bookings.length === 0 ? (
                  <p className="text-gray-500">No bookings yet. Book your first care session!</p>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="border border-pink-100 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-gray-800">{booking.careType}</h3>
                          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">{booking.status}</span>
                        </div>
                        <p className="text-sm text-gray-600">City: {booking.city}</p>
                        <p className="text-sm text-gray-600">Phone: {booking.phone}</p>
                        <p className="text-xs text-gray-400 mt-2">Booked on: {new Date(booking.date).toLocaleDateString()}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <MessageSquare className="w-6 h-6 text-pink-500" />
                  <h2 className="text-2xl font-bold">My Queries</h2>
                </div>
                
                {queries.length === 0 ? (
                  <p className="text-gray-500">No queries submitted yet.</p>
                ) : (
                  <div className="space-y-4">
                    {queries.map((query) => (
                      <div key={query.id} className="border border-pink-100 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-800 mb-2">{query.service}</h3>
                        <p className="text-sm text-gray-600 mb-2">{query.message}</p>
                        <p className="text-xs text-gray-400">Submitted on: {new Date(query.date).toLocaleDateString()}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;