import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Mail, Lock, Eye, EyeOff, AlertCircle, Navigation, Car, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setApiError('');
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validateForm()) return;
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        if (data.notification_count !== undefined) localStorage.setItem('notification_count', data.notification_count);

        if (data.user.role === 'admin') navigate('/admin/dashboard');
        else if (data.user.role === 'driver') await checkDriverStatus(data.token);
        else navigate(location.state?.from?.pathname || '/');
      } else {
        if (response.status === 401) setApiError('Invalid username or password.');
        else if (response.status === 403) setApiError(data.message || 'Your account has been deactivated.');
        else setApiError(data.message || 'Login failed. Please try again.');
      }
    } catch (error) {
      setApiError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const checkDriverStatus = async (token) => {
    try {
      const response = await fetch('http://localhost:8000/api/driver/info', {
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      });
      const data = await response.json();

      if (!data.success || !data.has_submitted) navigate('/driver-form');
      else if (data.driver.status === 'pending') navigate('/driver/pending');
      else if (data.driver.status === 'rejected') navigate('/driver/rejected', { state: { driver: data.driver } });
      else if (['approved', 'online', 'offline'].includes(data.driver.status)) {
        await fetch('http://localhost:8000/api/driver/update-status', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'online' }),
        });
        navigate('/driver/dashboard');
      } else navigate('/driver-form');
    } catch (error) {
      navigate('/driver-form');
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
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

        {/* Form Container */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-3 mb-10"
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
              <h1 className="text-4xl font-black text-black mb-2">Welcome back</h1>
              <p className="text-gray-600">Sign in to continue to your account</p>
            </motion.div>

            {/* Error */}
            <AnimatePresence>
              {apiError && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3"
                >
                  <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
                  <p className="text-sm text-red-700">{apiError}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email or Username</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your email or username"
                    className={`w-full pl-12 pr-4 py-4 bg-gray-100 border-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:bg-white transition-all ${errors.username ? 'border-red-300 focus:border-red-400' : 'border-transparent focus:border-black'
                      }`}
                  />
                </div>
                {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={`w-full pl-12 pr-12 py-4 bg-gray-100 border-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:bg-white transition-all ${errors.password ? 'border-red-300 focus:border-red-400' : 'border-transparent focus:border-black'
                      }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-sm text-black font-semibold hover:underline">
                  Forgot password?
                </button>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2 disabled:opacity-70"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Sign in</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            </motion.form>

            {/* Sign Up */}
            <motion.p
              className="mt-8 text-center text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Don't have an account?{' '}
              <button onClick={() => navigate('/register')} className="text-black font-bold hover:underline">
                Sign up
              </button>
            </motion.p>

            {/* Driver Link */}
            <motion.div
              className="mt-6 p-4 bg-gray-100 rounded-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                  <Car className="text-white" size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    Want to earn money driving?{' '}
                    <button onClick={() => navigate('/drive')} className="text-black font-bold hover:underline">
                      Sign up to drive
                    </button>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Right Side - Branding */}
      <motion.div
        className="hidden lg:flex flex-1 bg-black items-center justify-center p-12 relative overflow-hidden"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Background pattern */}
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
            {/* Animated car icon */}
            <motion.div
              className="mb-8"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <div className="w-24 h-24 mx-auto bg-emerald-500 rounded-3xl flex items-center justify-center">
                <Car size={48} />
              </div>
            </motion.div>

            <h2 className="text-4xl font-black mb-4">Your ride, your way</h2>
            <p className="text-gray-400 text-lg mb-8">
              Get where you're going with reliable rides at the tap of a button.
            </p>

            <div className="flex items-center justify-center space-x-8 text-sm">
              <div>
                <div className="text-3xl font-black text-emerald-400">4.9★</div>
                <div className="text-gray-500">App Rating</div>
              </div>
              <div className="w-px h-12 bg-gray-700" />
              <div>
                <div className="text-3xl font-black text-emerald-400">50K+</div>
                <div className="text-gray-500">Daily Rides</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;