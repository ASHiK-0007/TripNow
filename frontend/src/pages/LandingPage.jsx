import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, MapPin, Shield, DollarSign, Star, Navigation, Zap, Users, Award, Phone, Mail, ArrowRight, Play, ChevronDown, Car, Clock, CheckCircle, Route } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import NotificationBadge from '../components/NotificationBadge';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Animated Car SVG Component
const AnimatedCar = ({ className = '', delay = 0 }) => (
  <motion.svg
    viewBox="0 0 120 50"
    className={className}
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.8 }}
  >
    {/* Car Body */}
    <motion.path
      d="M15,35 L20,20 Q25,15 40,15 L80,15 Q95,15 100,20 L105,35 L15,35 Z"
      fill="url(#carGradient)"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: delay + 0.2, duration: 1 }}
    />
    {/* Car Top */}
    <motion.path
      d="M30,15 L35,5 Q40,2 60,2 Q80,2 85,5 L90,15"
      fill="url(#carGradient)"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: delay + 0.4, duration: 0.8 }}
    />
    {/* Windows */}
    <path d="M35,12 L38,5 Q45,3 60,3 Q75,3 82,5 L85,12 Z" fill="rgba(135,206,235,0.7)" />
    {/* Wheels */}
    <motion.circle cx="30" cy="38" r="8" fill="#1a1a1a"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
    />
    <motion.circle cx="90" cy="38" r="8" fill="#1a1a1a"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
    />
    <circle cx="30" cy="38" r="4" fill="#888" />
    <circle cx="90" cy="38" r="4" fill="#888" />
    {/* Headlights */}
    <circle cx="105" cy="28" r="3" fill="#fef3c7" />
    <circle cx="15" cy="28" r="3" fill="#ef4444" />
    <defs>
      <linearGradient id="carGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#0ea5e9" />
      </linearGradient>
    </defs>
  </motion.svg>
);

// Animated Route Line
const AnimatedRoute = ({ className = '' }) => (
  <svg viewBox="0 0 400 100" className={className}>
    <motion.path
      d="M0,50 Q100,20 200,50 T400,50"
      fill="none"
      stroke="url(#routeGradient)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="10,5"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
    {/* Pickup Marker */}
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }}>
      <circle cx="10" cy="50" r="8" fill="#10b981" />
      <circle cx="10" cy="50" r="4" fill="white" />
    </motion.g>
    {/* Dropoff Marker */}
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5 }}>
      <circle cx="390" cy="50" r="8" fill="#3b82f6" />
      <circle cx="390" cy="50" r="4" fill="white" />
    </motion.g>
    <defs>
      <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
    </defs>
  </svg>
);

// Floating Location Pin
const FloatingPin = ({ color = '#10b981', delay = 0, size = 60 }) => (
  <motion.div
    className="absolute"
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: [0, -10, 0], opacity: 1 }}
    transition={{
      y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
      opacity: { delay, duration: 0.5 }
    }}
  >
    <svg width={size} height={size * 1.4} viewBox="0 0 40 56">
      <path
        d="M20,0 C9,0 0,9 0,20 C0,35 20,56 20,56 C20,56 40,35 40,20 C40,9 31,0 20,0 Z"
        fill={color}
      />
      <circle cx="20" cy="20" r="8" fill="white" />
    </svg>
  </motion.div>
);

const TripNowLanding = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeService, setActiveService] = useState('ride');
  const [user, setUser] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');

  const featuresRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
  }, []);

  useEffect(() => {
    if (featuresRef.current) {
      gsap.fromTo(featuresRef.current.children,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: featuresRef.current, start: "top 85%" }
        }
      );
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-black text-white">
        <div className="container mx-auto flex justify-between items-center text-sm py-2.5 px-6">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={14} />
              <span>+880 1234-567890</span>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <Mail size={14} />
              <span>support@tripnow.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span className="text-emerald-400 font-medium">🎉 Get 20% off your first ride!</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <motion.header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-lg' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => navigate('/')}
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                <Navigation className="text-white transform rotate-45" size={20} />
              </div>
              <span className="text-2xl font-black text-black">TripNow</span>
            </motion.div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-8">
              {['Ride', 'Drive', 'Business', 'About'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => navigate(`/${item.toLowerCase()}`)}
                  className="text-gray-700 hover:text-black font-medium transition-colors"
                  whileHover={{ y: -2 }}
                >
                  {item}
                </motion.button>
              ))}
            </nav>

            {/* Auth */}
            <div className="hidden lg:flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <NotificationBadge user={user} />
                  <div className="relative">
                    <button
                      onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                    >
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium">{user.name?.split(' ')[0]}</span>
                      <ChevronDown size={16} />
                    </button>

                    <AnimatePresence>
                      {showProfileDropdown && (
                        <>
                          <div className="fixed inset-0 z-40" onClick={() => setShowProfileDropdown(false)} />
                          <motion.div
                            className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border z-50 overflow-hidden"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                          >
                            <div className="px-4 py-3 border-b bg-gray-50">
                              <p className="font-semibold">{user.name}</p>
                              <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                            <div className="py-2">
                              {user.role === 'driver' && (
                                <button onClick={() => { setShowProfileDropdown(false); navigate('/driver/dashboard'); }} className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3">
                                  <Car size={18} />
                                  <span>Driver Dashboard</span>
                                </button>
                              )}
                              <button onClick={() => { setShowProfileDropdown(false); navigate('/profile'); }} className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3">
                                <Users size={18} />
                                <span>Profile</span>
                              </button>
                              <button onClick={handleLogout} className="w-full px-4 py-2 text-left hover:bg-red-50 text-red-600 flex items-center space-x-3">
                                <X size={18} />
                                <span>Sign Out</span>
                              </button>
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                <>
                  <button onClick={() => navigate('/login')} className="font-medium text-gray-700 hover:text-black transition-colors">
                    Log in
                  </button>
                  <motion.button
                    onClick={() => navigate('/register')}
                    className="px-6 py-2.5 bg-black text-white font-medium rounded-full hover:bg-gray-800 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Sign up
                  </motion.button>
                </>
              )}
            </div>

            <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-6 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <motion.h1
                  className="text-5xl lg:text-7xl font-black text-black leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Go anywhere with
                  <span className="block text-emerald-500">TripNow</span>
                </motion.h1>
                <motion.p
                  className="mt-6 text-xl text-gray-600 max-w-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Request a ride, hop in, and go. Available in 100+ cities, your ride is just a tap away.
                </motion.p>
              </div>

              {/* Quick Booking */}
              <motion.div
                className="bg-white p-6 rounded-2xl shadow-2xl border max-w-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="space-y-4">
                  {/* Pickup */}
                  <div className="flex items-center space-x-3 p-4 bg-gray-100 rounded-xl">
                    <div className="w-3 h-3 bg-black rounded-full" />
                    <input
                      type="text"
                      placeholder="Enter pickup location"
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-500"
                    />
                  </div>

                  {/* Dropoff */}
                  <div className="flex items-center space-x-3 p-4 bg-gray-100 rounded-xl">
                    <div className="w-3 h-3 bg-gray-400 rounded-sm" />
                    <input
                      type="text"
                      placeholder="Enter destination"
                      value={dropLocation}
                      onChange={(e) => setDropLocation(e.target.value)}
                      className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-500"
                    />
                  </div>

                  <div className="flex space-x-3">
                    <motion.button
                      onClick={() => navigate('/ride')}
                      className="flex-1 py-4 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>See prices</span>
                      <ArrowRight size={18} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right - Illustration */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {/* Map-like background */}
              <div className="relative bg-gray-100 rounded-3xl p-8 overflow-hidden">
                {/* Grid pattern for map feel */}
                <div className="absolute inset-0 opacity-30">
                  <svg className="w-full h-full">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cbd5e1" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Animated Route */}
                <div className="relative z-10 py-16">
                  <AnimatedRoute className="w-full" />

                  {/* Car on route */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    animate={{ x: [-100, 100] }}
                    transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  >
                    <AnimatedCar className="w-24 h-12" />
                  </motion.div>

                  {/* Location markers */}
                  <div className="absolute top-4 left-4">
                    <FloatingPin color="#10b981" delay={0.5} size={40} />
                  </div>
                  <div className="absolute top-4 right-4">
                    <FloatingPin color="#3b82f6" delay={0.8} size={40} />
                  </div>
                </div>

                {/* Info cards */}
                <motion.div
                  className="absolute bottom-4 left-4 bg-white rounded-xl p-3 shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  <div className="flex items-center space-x-2">
                    <Clock size={16} className="text-emerald-500" />
                    <span className="text-sm font-medium">5 min away</span>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute bottom-4 right-4 bg-white rounded-xl p-3 shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <div className="flex items-center space-x-2">
                    <DollarSign size={16} className="text-blue-500" />
                    <span className="text-sm font-medium">৳500</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-black mb-4">How TripNow Works</h2>
            <p className="text-xl text-gray-600">Get a ride in 3 easy steps</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: '1', icon: MapPin, title: 'Set Location', desc: 'Enter your pickup and destination' },
              { step: '2', icon: Car, title: 'Choose Ride', desc: 'Select from available ride options' },
              { step: '3', icon: CheckCircle, title: 'Enjoy Trip', desc: 'Sit back and enjoy your journey' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center">
                    <item.icon className="text-white" size={32} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: 'Fast Pickup', desc: 'Average wait time under 5 minutes' },
              { icon: Shield, title: 'Safe Rides', desc: 'Vetted drivers & real-time tracking' },
              { icon: DollarSign, title: 'Fair Prices', desc: 'Transparent pricing, no hidden fees' },
              { icon: Award, title: '24/7 Support', desc: 'Help available anytime you need' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="p-6 border-2 border-gray-100 rounded-2xl hover:border-black hover:shadow-lg transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon size={24} className="text-black" />
                </div>
                <h3 className="text-lg font-bold text-black mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '50K+', label: 'Daily Rides' },
              { number: '10K+', label: 'Active Drivers' },
              { number: '100+', label: 'Cities' },
              { number: '4.9', label: 'App Rating' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="text-5xl font-black text-emerald-400 mb-2">{stat.number}</div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Drive with us CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Ride */}
            <motion.div
              className="bg-gray-100 rounded-3xl p-8 lg:p-12 relative overflow-hidden"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-black text-black mb-4">Ride with TripNow</h3>
              <p className="text-gray-600 mb-6 max-w-sm">Get reliable rides in minutes. Available 24/7 in 100+ cities.</p>
              <motion.button
                onClick={() => navigate('/ride')}
                className="px-8 py-3 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-colors inline-flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <span>Request a ride</span>
                <ArrowRight size={18} />
              </motion.button>
              <div className="absolute bottom-0 right-0 opacity-10">
                <Car size={200} />
              </div>
            </motion.div>

            {/* Drive */}
            <motion.div
              className="bg-black rounded-3xl p-8 lg:p-12 relative overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-black text-white mb-4">Drive with TripNow</h3>
              <p className="text-gray-400 mb-6 max-w-sm">Make money on your schedule. Sign up to drive today.</p>
              <motion.button
                onClick={() => navigate('/drive')}
                className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <span>Start earning</span>
                <ArrowRight size={18} />
              </motion.button>
              <div className="absolute bottom-0 right-0 opacity-10">
                <DollarSign size={200} strokeWidth={1} className="text-white" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                  <Navigation className="text-white transform rotate-45" size={20} />
                </div>
                <span className="text-2xl font-black">TripNow</span>
              </div>
              <p className="text-gray-600 mb-6 max-w-sm">Your reliable ride-sharing partner. Fast, safe, and affordable transportation.</p>
            </div>

            {[
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
              { title: 'Products', links: ['Ride', 'Drive', 'Business', 'Food'] },
              { title: 'Support', links: ['Help', 'Safety', 'Contact', 'FAQ'] }
            ].map((col, idx) => (
              <div key={idx}>
                <h5 className="font-bold mb-4">{col.title}</h5>
                <ul className="space-y-3">
                  {col.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-gray-600 hover:text-black transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t pt-8 text-center text-gray-600">
            <p>&copy; 2025 TripNow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TripNowLanding;