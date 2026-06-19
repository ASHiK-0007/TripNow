import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Navigation, Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, ExternalLink, MessageCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '../components/ui/GlassCard';
import AnimatedButton from '../components/ui/AnimatedButton';
import AnimatedInput from '../components/ui/AnimatedInput';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Contact = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardsRef = useRef(null);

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

  // GSAP animations
  useEffect(() => {
    if (cardsRef.current) {
      gsap.fromTo(cardsRef.current.children,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
          }
        }
      );
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const contactCards = [
    {
      icon: Phone,
      title: 'Call Support',
      content: '+880 1234-567890',
      subcontent: 'Available 24/7 for urgent matters',
      color: 'emerald'
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'support@tripnow.com',
      subcontent: 'Typically reply within 2 hours',
      color: 'blue'
    },
    {
      icon: MapPin,
      title: 'Visit Office',
      content: 'Dhaka, Bangladesh',
      subcontent: 'Mon-Fri, 9:00 AM - 6:00 PM',
      color: 'purple'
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
            transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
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
              ].map((item) => (
                <motion.button
                  key={item.name}
                  onClick={() => navigate(item.href)}
                  className={`relative px-4 py-2 font-medium transition-colors rounded-xl hover:bg-white/50 ${item.name === 'Contact' ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'
                    }`}
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                  {item.name === 'Contact' && (
                    <motion.div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-500 rounded-full" />
                  )}
                </motion.button>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-3">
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
      <section className="relative pt-20 pb-16 px-6">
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
            <span className="text-emerald-700 text-sm font-semibold">24/7 Customer Support</span>
          </motion.div>

          <motion.h1
            className="text-5xl lg:text-7xl font-black leading-tight text-gray-800 mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Let's Start
            <motion.span
              className="block mt-2"
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              A Conversation
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Ready to transform your mobility experience? Our team is here to help you
            navigate the future of transportation.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-6 text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <Phone size={18} className="text-emerald-500" />
              <span className="font-semibold">+880 1234-567890</span>
            </motion.div>
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <Mail size={18} className="text-blue-500" />
              <span className="font-semibold">support@tripnow.com</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="relative py-12 px-6">
        <div className="container mx-auto">
          <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {contactCards.map((card, idx) => (
              <GlassCard key={idx} delay={idx * 0.1} glowColor={card.color}>
                <motion.div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${card.color === 'emerald' ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' :
                      card.color === 'blue' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                        'bg-gradient-to-br from-purple-500 to-purple-600'
                    }`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <card.icon className="text-white" size={24} />
                </motion.div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{card.title}</h3>
                <p className="text-lg font-semibold text-gray-700 mb-1">{card.content}</p>
                <p className="text-gray-500 text-sm">{card.subcontent}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="relative py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <h2 className="text-3xl lg:text-4xl font-black mb-4 text-gray-800">
                  Get in Touch
                  <span className="block" style={{
                    background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    We're Listening
                  </span>
                </h2>
                <p className="text-gray-500 text-lg">
                  Have a project in mind? We'd love to hear from you.
                </p>
              </div>

              <GlassCard hover3D={false} padding="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                      <AnimatedInput
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                      <AnimatedInput
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@company.com"
                        icon={Mail}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
                    <AnimatedInput
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="How can we help you?"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                    <motion.textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-white/70 backdrop-blur-sm border border-gray-200/50 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:bg-white transition-all resize-none"
                      placeholder="Tell us about your project or inquiry..."
                      whileFocus={{ scale: 1.01 }}
                    />
                  </div>

                  <AnimatedButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    loading={isSubmitting}
                    icon={Send}
                  >
                    Send Message
                  </AnimatedButton>

                  <AnimatePresence>
                    {submitStatus === 'success' && (
                      <motion.div
                        className="flex items-center space-x-3 p-4 bg-emerald-50/80 backdrop-blur-sm border border-emerald-200 rounded-xl"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        <CheckCircle className="text-emerald-500" size={24} />
                        <div>
                          <p className="font-semibold text-emerald-700">Message sent successfully!</p>
                          <p className="text-sm text-emerald-600">We'll get back to you within 24 hours.</p>
                        </div>
                      </motion.div>
                    )}

                    {submitStatus === 'error' && (
                      <motion.div
                        className="flex items-center space-x-3 p-4 bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-xl"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        <AlertCircle className="text-red-500" size={24} />
                        <div>
                          <p className="font-semibold text-red-700">Something went wrong</p>
                          <p className="text-sm text-red-600">Please try again later.</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </GlassCard>
            </motion.div>

            {/* Info Side */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Map Card */}
              <GlassCard hover3D={true} glowColor="blue" padding="p-0">
                <div className="aspect-video rounded-2xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-emerald-50/60 to-purple-50/80" />

                  {/* Grid pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {[...Array(10)].map((_, i) => (
                        <g key={i}>
                          <line x1={i * 10} y1="0" x2={i * 10} y2="100" stroke="#3b82f6" strokeWidth="0.5" />
                          <line x1="0" y1={i * 10} x2="100" y2={i * 10} stroke="#3b82f6" strokeWidth="0.5" />
                        </g>
                      ))}
                    </svg>
                  </div>

                  {/* Center content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <MapPin className="text-white" size={28} />
                      </motion.div>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">TripNow Headquarters</h3>
                      <p className="text-gray-500 mb-4">Dhaka, Bangladesh</p>
                      <motion.a
                        href="https://maps.google.com/?q=Dhaka+Bangladesh"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-xl text-emerald-600 font-semibold hover:bg-white transition-all"
                        whileHover={{ scale: 1.05 }}
                      >
                        <span>Open in Maps</span>
                        <ExternalLink size={16} />
                      </motion.a>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Office Hours */}
              <GlassCard glowColor="emerald">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="text-emerald-500" size={24} />
                  <h3 className="text-xl font-bold text-gray-800">Office Hours</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
                    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
                    { day: 'Sunday', hours: 'Emergency Only' }
                  ].map((schedule, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                      <span className="font-semibold text-gray-700 text-sm">{schedule.day}</span>
                      <span className="text-gray-500 text-sm">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* Emergency Card */}
              <motion.div
                className="p-6 rounded-2xl relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.9) 0%, rgba(59, 130, 246, 0.9) 100%)',
                }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Floating particles */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 bg-white/30 rounded-full"
                    style={{ left: `${20 + i * 15}%`, top: `${30 + i * 10}%` }}
                    animate={{ y: [0, -10, 0], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2 + i * 0.5, repeat: Infinity }}
                  />
                ))}

                <h3 className="text-xl font-bold text-white mb-2">Emergency Support</h3>
                <p className="text-emerald-100 mb-4">24/7 emergency line for urgent matters</p>
                <div className="flex items-center space-x-2 text-white">
                  <Phone size={20} />
                  <span className="font-bold text-lg">+880 1234-567891</span>
                </div>
              </motion.div>

              {/* What to Expect */}
              <GlassCard>
                <h4 className="font-bold text-gray-800 mb-4">What to Expect</h4>
                <div className="space-y-3">
                  {[
                    'Response within 2 hours during business hours',
                    'Dedicated account manager for enterprise inquiries',
                    '24/7 technical support available'
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="flex items-start space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <CheckCircle className="text-emerald-500 flex-shrink-0 mt-0.5" size={18} />
                      <span className="text-gray-600 text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-6 mt-12" style={{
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
              <p className="text-gray-400 text-sm leading-relaxed">Fast, secure, and reliable transportation.</p>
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
                      <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">{link}</a>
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

export default Contact;