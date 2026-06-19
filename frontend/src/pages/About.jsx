import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Target, Eye, Heart, Users, Award, TrendingUp, Shield, Zap, Star, ChevronRight, Menu, X, MapPin, Clock, DollarSign, Navigation, Phone, Mail, Globe, Cpu, ShieldCheck, Rocket, LogOut, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/ui/GlassCard';
import AnimatedButton from '../components/ui/AnimatedButton';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const About = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [counters, setCounters] = useState({ users: 0, drivers: 0, cities: 0, rating: 0 });
  const [activeValue, setActiveValue] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const valuesRef = useRef(null);

  // Mouse parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
    navigate('/login');
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const animateCounters = () => {
      const targets = { users: 50000, drivers: 10000, cities: 100, rating: 49 };
      const duration = 2000;
      const steps = 60;
      const increment = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        setCounters({
          users: Math.floor(targets.users * progress),
          drivers: Math.floor(targets.drivers * progress),
          cities: Math.floor(targets.cities * progress),
          rating: Math.floor(targets.rating * progress) / 10
        });
        if (step >= steps) clearInterval(timer);
      }, increment);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.disconnect();
        }
      });
    });

    const statsSection = document.getElementById('stats-section');
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  // GSAP Animation for values
  useEffect(() => {
    if (valuesRef.current) {
      gsap.fromTo(valuesRef.current.children,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: valuesRef.current,
            start: "top 80%",
          }
        }
      );
    }
  }, []);

  const values = [
    {
      icon: ShieldCheck,
      title: 'Safety First',
      desc: 'Advanced AI-powered safety features and 24/7 monitoring ensure every journey is secure',
      color: 'emerald'
    },
    {
      icon: Cpu,
      title: 'Smart Technology',
      desc: 'Machine learning algorithms optimize routes and match you with the perfect driver',
      color: 'blue'
    },
    {
      icon: Globe,
      title: 'Global Vision',
      desc: 'Expanding to new markets while maintaining our commitment to local communities',
      color: 'purple'
    },
    {
      icon: Rocket,
      title: 'Innovation',
      desc: 'Constantly evolving our platform with cutting-edge features and sustainable solutions',
      color: 'amber'
    }
  ];

  return (
    <div className="min-h-screen overflow-hidden" style={{
      background: 'linear-gradient(135deg, #FFFDF7 0%, #FFF8E7 25%, #FFFCF2 50%, #FFF9E6 75%, #FFFDF5 100%)',
    }}>
      {/* Animated 3D Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
            x: mousePosition.x * 0.5,
            y: mousePosition.y * 0.5,
          }}
          animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/3 -right-20 w-[400px] h-[400px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 70%)',
            filter: 'blur(80px)',
            x: mousePosition.x * -0.3,
            y: mousePosition.y * -0.3,
          }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 5 }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-[350px] h-[350px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
            filter: 'blur(70px)',
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: 3 }}
        />

        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              background: i % 3 === 0 ? 'rgba(16, 185, 129, 0.4)' : i % 3 === 1 ? 'rgba(59, 130, 246, 0.4)' : 'rgba(139, 92, 246, 0.4)',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2], scale: [1, 1.5, 1] }}
            transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.header
        className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-4'}`}
        style={{
          background: scrolled ? 'rgba(255, 253, 247, 0.85)' : 'rgba(255, 253, 247, 0.6)',
          backdropFilter: 'blur(20px)',
          boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.05)' : 'none',
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center space-x-3 group cursor-pointer"
              onClick={() => navigate('/')}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl shadow-lg" />
                <div className="absolute inset-1 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Navigation className="text-emerald-500 transform rotate-45" size={20} />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-black" style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  TripNow
                </h1>
                <p className="text-xs text-gray-500 tracking-wider font-semibold">MOVE SMARTER</p>
              </div>
            </motion.div>

            <nav className="hidden lg:flex items-center space-x-1">
              {[
                { name: 'Home', href: '/' },
                { name: 'Ride', href: '/ride' },
                { name: 'Drive', href: '/drive' },
                { name: 'About', href: '/about' },
                { name: 'Contact', href: '/contact' }
              ].map((item, index) => (
                <motion.button
                  key={item.name}
                  onClick={() => navigate(item.href)}
                  className={`relative px-4 py-2 font-medium transition-colors rounded-xl hover:bg-white/50 ${item.name === 'About' ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'
                    }`}
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                  {item.name === 'About' && (
                    <motion.div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-500 rounded-full" />
                  )}
                </motion.button>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-3">
              {!isLoggedIn && (
                <>
                  <motion.button
                    onClick={() => navigate('/login')}
                    className="px-5 py-2.5 text-gray-700 hover:text-emerald-600 font-semibold transition-all rounded-xl hover:bg-white/50"
                    whileHover={{ scale: 1.02 }}
                  >
                    Sign In
                  </motion.button>
                  <AnimatedButton onClick={() => navigate('/register')} variant="primary" size="md">
                    Sign Up
                  </AnimatedButton>
                </>
              )}
            </div>

            <button
              className="lg:hidden p-2 rounded-xl hover:bg-white/50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6">
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            className="inline-flex items-center px-5 py-2.5 mb-8 rounded-full"
            style={{
              background: 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="w-2 h-2 bg-emerald-500 rounded-full mr-2"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-emerald-700 text-sm font-semibold">EST. 2020 • 🚀 Our Journey</span>
          </motion.div>

          <motion.h1
            className="text-5xl lg:text-7xl font-black leading-tight text-gray-800 mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Revolutionizing
            <motion.span
              className="block mt-2"
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Transportation
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We're building the future of transportation through innovative technology,
            sustainable solutions, and an unwavering commitment to excellence.
          </motion.p>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {[
              { number: counters.users.toLocaleString(), label: 'Active Users', color: 'emerald' },
              { number: counters.drivers.toLocaleString(), label: 'Driver Partners', color: 'blue' },
              { number: counters.cities, label: 'Cities Worldwide', color: 'purple' },
              { number: `${counters.rating.toFixed(1)}★`, label: 'Customer Rating', color: 'amber' }
            ].map((stat, idx) => (
              <GlassCard key={idx} delay={idx * 0.1} glowColor={stat.color} padding="p-5">
                <div className={`text-3xl font-black mb-1 ${stat.color === 'emerald' ? 'text-emerald-600' :
                    stat.color === 'blue' ? 'text-blue-600' :
                      stat.color === 'purple' ? 'text-purple-600' : 'text-amber-600'
                  }`}>
                  {stat.number}
                </div>
                <div className="text-sm font-semibold text-gray-500">{stat.label}</div>
              </GlassCard>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="relative py-24 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="inline-flex items-center px-4 py-2 rounded-full"
                style={{
                  background: 'rgba(59, 130, 246, 0.1)',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                }}
              >
                <span className="text-blue-700 text-sm font-semibold">OUR JOURNEY</span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-black text-gray-800 leading-tight">
                Pioneering the Future of
                <span className="block" style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  Smart Transportation
                </span>
              </h2>

              <div className="space-y-4 text-lg text-gray-500 leading-relaxed">
                <p>
                  Founded by a team of visionary engineers and transportation experts,
                  TripNow emerged as a response to the growing need for intelligent,
                  sustainable urban mobility solutions.
                </p>
                <p>
                  Our platform leverages cutting-edge AI and machine learning to optimize
                  routes, reduce congestion, and provide unparalleled service quality.
                </p>
              </div>

              <div className="flex space-x-8 pt-4">
                <div>
                  <div className="text-3xl font-black text-emerald-600">2020</div>
                  <div className="text-sm font-semibold text-gray-500">Company Founded</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-blue-600">15+</div>
                  <div className="text-sm font-semibold text-gray-500">Countries Served</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassCard hover3D={true} glowColor="emerald" padding="p-0">
                <div className="aspect-square rounded-2xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-blue-50/50 to-purple-50/50" />

                  {/* Floating icons */}
                  <motion.div
                    className="absolute top-1/4 left-1/4"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center">
                      <Zap className="text-emerald-600" size={28} />
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute top-1/3 right-1/4"
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                  >
                    <div className="w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center">
                      <ShieldCheck className="text-blue-600" size={20} />
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute bottom-1/4 left-1/3"
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                  >
                    <div className="w-10 h-10 bg-white rounded-xl shadow-xl flex items-center justify-center">
                      <Globe className="text-purple-600" size={18} />
                    </div>
                  </motion.div>

                  {/* Center element */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <motion.div
                        className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Rocket className="text-white" size={36} />
                      </motion.div>
                      <h3 className="text-xl font-bold text-gray-800">Innovation Driven</h3>
                      <p className="text-gray-500 text-sm mt-2">Transforming mobility through technology</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-24 px-6">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl font-black mb-4 text-gray-800">
              Our Core Principles
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              The foundation of everything we build
            </p>
          </motion.div>

          <div ref={valuesRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, idx) => (
              <GlassCard
                key={idx}
                delay={idx * 0.1}
                glowColor={value.color}
                className="cursor-pointer"
              >
                <motion.div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${value.color === 'emerald' ? 'bg-emerald-50' :
                      value.color === 'blue' ? 'bg-blue-50' :
                        value.color === 'purple' ? 'bg-purple-50' : 'bg-amber-50'
                    }`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <value.icon className={`${value.color === 'emerald' ? 'text-emerald-500' :
                      value.color === 'blue' ? 'text-blue-500' :
                        value.color === 'purple' ? 'text-purple-500' : 'text-amber-500'
                    }`} size={28} />
                </motion.div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{value.title}</h3>
                <p className="text-gray-500 text-sm">{value.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="relative py-24 px-6">
        <div className="container mx-auto">
          <motion.div
            className="relative p-12 rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.9) 0%, rgba(59, 130, 246, 0.9) 50%, rgba(139, 92, 246, 0.9) 100%)',
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Floating particles */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
                animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
                transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
              />
            ))}

            <div className="text-center mb-12 relative z-10">
              <h2 className="text-4xl font-black text-white mb-2">Global Impact</h2>
              <p className="text-white/80">Transforming transportation worldwide</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {[
                { number: `${counters.users.toLocaleString()}+`, label: 'Rides Completed', icon: TrendingUp },
                { number: `${counters.drivers.toLocaleString()}+`, label: 'Driver Partners', icon: Users },
                { number: `${counters.cities}+`, label: 'Cities Worldwide', icon: Globe },
                { number: `${counters.rating.toFixed(1)}★`, label: 'Customer Rating', icon: Star }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="text-center"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <stat.icon className="mx-auto text-white/80 mb-4" size={36} />
                  <div className="text-4xl font-black text-white mb-1">{stat.number}</div>
                  <div className="text-white/80 font-semibold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6">
        <div className="container mx-auto text-center">
          <motion.div
            className="max-w-3xl mx-auto space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-6xl font-black leading-tight text-gray-800">
              Ready to Shape the
              <span className="block" style={{
                background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Future of Mobility?
              </span>
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              Join millions of users who have already made the switch to smarter transportation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <AnimatedButton onClick={() => navigate('/register')} variant="primary" size="xl" icon={ArrowRight}>
                Start Your Journey
              </AnimatedButton>
              <AnimatedButton onClick={() => navigate('/contact')} variant="secondary" size="xl">
                Contact Our Team
              </AnimatedButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-6" style={{
        background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
      }}>
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Navigation className="text-white transform rotate-45" size={18} />
                </div>
                <div>
                  <h4 className="text-lg font-black" style={{
                    background: 'linear-gradient(135deg, #10b981 0%, #60a5fa 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    TripNow
                  </h4>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                The next generation of ride-sharing. Fast, secure, and reliable.
              </p>
            </div>

            {[
              { title: 'Company', links: ['About', 'Careers', 'Blog'] },
              { title: 'Support', links: ['Help', 'Safety', 'Contact'] },
              { title: 'Legal', links: ['Terms', 'Privacy', 'Cookies'] }
            ].map((col, idx) => (
              <div key={idx}>
                <h5 className="font-bold mb-4 text-white">{col.title}</h5>
                <ul className="space-y-2">
                  {col.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-700/50 pt-8 text-center">
            <p className="text-gray-500 text-sm">&copy; 2025 TripNow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;