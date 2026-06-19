import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, Mail, Phone, Lock, Car, Users, ArrowRight, ArrowLeft, CheckCircle, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'user'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('driver') === 'true') {
      setFormData(prev => ({ ...prev, role: 'driver' }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) newErrors.username = 'Only letters, numbers, and underscores';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (formData.role === 'driver' && !formData.phone.trim()) newErrors.phone = 'Phone is required for drivers';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 characters';
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm your password';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setTimeout(() => navigate(formData.role === 'driver' ? '/driver-form' : '/'), 1500);
      } else {
        if (data.errors) setErrors(data.errors);
        else alert(data.message || 'Registration failed');
      }
    } catch (error) {
      alert('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="text-white" size={40} />
          </motion.div>
          <h2 className="text-3xl font-black text-black mb-2">Welcome to TripNow!</h2>
          <p className="text-gray-600">Redirecting you now...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col">
        <div className="p-6">
          <motion.button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-gray-600 hover:text-black font-medium"
            whileHover={{ x: -3 }}
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </motion.button>
        </div>

        <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
          <div className="w-full max-w-md py-8">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-3 mb-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <Navigation className="text-white transform rotate-45" size={24} />
              </div>
              <span className="text-3xl font-black">TripNow</span>
            </motion.div>

            {/* Title */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-4xl font-black text-black mb-2">
                {formData.role === 'driver' ? 'Become a driver' : 'Create account'}
              </h1>
              <p className="text-gray-600">
                {formData.role === 'driver' ? 'Start earning on your schedule' : 'Sign up to get started'}
              </p>
            </motion.div>

            {/* Role Toggle */}
            <motion.div
              className="flex p-1 bg-gray-100 rounded-xl mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, role: 'user' }))}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg font-semibold transition-all ${formData.role === 'user' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
                  }`}
              >
                <Users size={18} />
                <span>Ride</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, role: 'driver' }))}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg font-semibold transition-all ${formData.role === 'driver' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
                  }`}
              >
                <Car size={18} />
                <span>Drive</span>
              </button>
            </motion.div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full pl-11 pr-4 py-3.5 bg-gray-100 border-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:bg-white transition-all ${errors.name ? 'border-red-300' : 'border-transparent focus:border-black'
                      }`}
                  />
                </div>
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">@</span>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Choose a username"
                    className={`w-full pl-11 pr-4 py-3.5 bg-gray-100 border-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:bg-white transition-all ${errors.username ? 'border-red-300' : 'border-transparent focus:border-black'
                      }`}
                  />
                </div>
                {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`w-full pl-11 pr-4 py-3.5 bg-gray-100 border-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:bg-white transition-all ${errors.email ? 'border-red-300' : 'border-transparent focus:border-black'
                      }`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone {formData.role === 'driver' && <span className="text-red-500">*</span>}
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+880 1234-567890"
                    className={`w-full pl-11 pr-4 py-3.5 bg-gray-100 border-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:bg-white transition-all ${errors.phone ? 'border-red-300' : 'border-transparent focus:border-black'
                      }`}
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    className={`w-full pl-11 pr-11 py-3.5 bg-gray-100 border-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:bg-white transition-all ${errors.password ? 'border-red-300' : 'border-transparent focus:border-black'
                      }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter your password"
                    className={`w-full pl-11 pr-11 py-3.5 bg-gray-100 border-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:bg-white transition-all ${errors.confirmPassword ? 'border-red-300' : 'border-transparent focus:border-black'
                      }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2 disabled:opacity-70 mt-6"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{formData.role === 'driver' ? 'Continue' : 'Create account'}</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            </motion.form>

            {/* Sign In Link */}
            <motion.p
              className="mt-6 text-center text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Already have an account?{' '}
              <button onClick={() => navigate('/login')} className="text-black font-bold hover:underline">
                Sign in
              </button>
            </motion.p>

            {/* Driver Info */}
            <AnimatePresence>
              {formData.role === 'driver' && (
                <motion.div
                  className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-emerald-500 flex-shrink-0 mt-0.5" size={18} />
                    <div className="text-sm text-gray-700">
                      <p className="font-medium">Next: Complete your driver profile</p>
                      <p className="text-gray-500">Verification takes 24-48 hours</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right Side - Branding */}
      <motion.div
        className="hidden lg:flex flex-1 bg-emerald-500 items-center justify-center p-12 relative overflow-hidden"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative z-10 text-center text-white max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="mb-8"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <div className="w-24 h-24 mx-auto bg-white rounded-3xl flex items-center justify-center">
                {formData.role === 'driver' ? (
                  <Car size={48} className="text-emerald-500" />
                ) : (
                  <Users size={48} className="text-emerald-500" />
                )}
              </div>
            </motion.div>

            <h2 className="text-4xl font-black mb-4">
              {formData.role === 'driver' ? 'Drive & Earn' : 'Join TripNow'}
            </h2>
            <p className="text-emerald-100 text-lg mb-8">
              {formData.role === 'driver'
                ? 'Set your own hours. Earn on your terms. Be your own boss.'
                : 'Fast, reliable rides whenever you need them. Affordable prices.'}
            </p>

            <div className="flex items-center justify-center space-x-8 text-sm">
              <div>
                <div className="text-3xl font-black">50K+</div>
                <div className="text-emerald-200">Daily Rides</div>
              </div>
              <div className="w-px h-12 bg-emerald-400" />
              <div>
                <div className="text-3xl font-black">100+</div>
                <div className="text-emerald-200">Cities</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;