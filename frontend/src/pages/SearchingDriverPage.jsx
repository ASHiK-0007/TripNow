import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Clock, Car, Star, CheckCircle, XCircle, Loader, Check, User, AlertTriangle, ArrowLeft, RefreshCw } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const SearchingDriverPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const rideData = location.state?.ride;
  const noDriversInitially = location.state?.noDriversInitially;

  const [searchState, setSearchState] = useState('searching'); // 'searching', 'found', 'timeout'
  const [driver, setDriver] = useState(null);
  const [searchProgress, setSearchProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(180); // 3 minutes in seconds
  const [showSorryModal, setShowSorryModal] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const pollIntervalRef = useRef(null);
  const timeoutRef = useRef(null);
  const countdownRef = useRef(null);

  // 3-minute timeout countdown
  useEffect(() => {
    if (!rideData || searchState !== 'searching') return;

    countdownRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          // Time's up - show sorry modal
          clearInterval(countdownRef.current);
          clearInterval(pollIntervalRef.current);
          setSearchState('timeout');
          setShowSorryModal(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [rideData, searchState]);

  // Progress bar animation
  useEffect(() => {
    if (!rideData || searchState !== 'searching') return;

    const progressInterval = setInterval(() => {
      setSearchProgress(prev => {
        // Progress based on time remaining (180s = 0%, 0s = 100%)
        const elapsed = 180 - timeRemaining;
        return Math.min((elapsed / 180) * 100, 95); // Max 95% until driver found
      });
    }, 500);

    return () => clearInterval(progressInterval);
  }, [rideData, timeRemaining, searchState]);

  // Poll for driver assignment
  useEffect(() => {
    if (!rideData || searchState !== 'searching') return;

    // Don't poll if it's a pending (not yet created) ride
    if (rideData.id?.toString().startsWith('pending-')) {
      // For pending rides, try to create the booking every 30 seconds
      pollIntervalRef.current = setInterval(async () => {
        await retryBooking();
      }, 30000);
    } else {
      // For real rides, poll for driver assignment
      pollIntervalRef.current = setInterval(async () => {
        await checkDriverAssignment();
      }, 3000);
    }

    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
    };
  }, [rideData, searchState, retryCount]);

  const retryBooking = async () => {
    if (!rideData?.bookingData) return;

    try {
      const token = localStorage.getItem('auth_token');
      const response = await fetch('http://localhost:8000/api/rides/book', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(rideData.bookingData),
      });

      const data = await response.json();
      console.log('Retry booking response:', data);

      if (response.ok && data.success) {
        // Ride created! Update rideData and start polling for driver
        clearInterval(pollIntervalRef.current);
        // Navigate to self with real ride data
        navigate('/ride/searching', { state: { ride: data.ride }, replace: true });
      }
      setRetryCount(prev => prev + 1);
    } catch (error) {
      console.error('Retry booking error:', error);
    }
  };

  const checkDriverAssignment = async () => {
    if (!rideData || rideData.id?.toString().startsWith('pending-')) return;

    try {
      const token = localStorage.getItem('auth_token');
      const response = await fetch(`http://localhost:8000/api/rides/${rideData.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        if (['accepted', 'assigned'].includes(data.ride.status) && data.ride.driver) {
          setDriver(data.ride.driver);
          setSearchState('found');
          setSearchProgress(100);
          clearInterval(pollIntervalRef.current);
          clearInterval(countdownRef.current);

          setTimeout(() => {
            navigate('/ride/accepted', { state: { ride: data.ride } });
          }, 2500);
        } else if (data.ride.status === 'cancelled') {
          setError('Ride was cancelled');
          clearInterval(pollIntervalRef.current);
          clearInterval(countdownRef.current);
          setTimeout(() => navigate('/ride'), 2000);
        }
      }
    } catch (error) {
      console.error('Error checking driver assignment:', error);
    }
  };

  const handleCancelRide = async () => {
    if (!window.confirm('Are you sure you want to cancel this ride?')) return;

    try {
      // If it's a pending ride, just navigate back
      if (rideData.id?.toString().startsWith('pending-')) {
        navigate('/ride');
        return;
      }

      const token = localStorage.getItem('auth_token');
      const response = await fetch(`http://localhost:8000/api/rides/${rideData.id}/cancel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (data.success) {
        navigate('/ride');
      } else {
        setError(data.message || 'Failed to cancel ride');
      }
    } catch (error) {
      console.error('Error cancelling ride:', error);
      setError('Network error. Please try again.');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const searchingSteps = [
    { icon: MapPin, text: 'Notifying nearby drivers', delay: 0 },
    { icon: Car, text: 'Finding available vehicles', delay: 1000 },
    { icon: User, text: 'Waiting for driver acceptance', delay: 2000 },
  ];

  useEffect(() => {
    if (searchState !== 'searching') return;

    const stepInterval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % searchingSteps.length);
    }, 1500);

    return () => clearInterval(stepInterval);
  }, [searchState]);

  // Sorry Modal - No drivers found after 3 minutes
  if (showSorryModal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl p-8 text-center shadow-2xl">
            {/* Sorry Icon */}
            <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-12 h-12 text-orange-500" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">Sorry, No Drivers Available</h2>
            <p className="text-gray-600 mb-6">
              We couldn't find an available driver for your ride at this time. Please try again later or choose a different vehicle type.
            </p>

            {/* Ride Details */}
            <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mt-1"></div>
                  <div>
                    <p className="text-xs text-gray-500">Pickup</p>
                    <p className="text-sm font-medium text-gray-900">{rideData?.pickup_location}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-3 h-3 bg-red-500 rounded-sm mt-1"></div>
                  <div>
                    <p className="text-xs text-gray-500">Dropoff</p>
                    <p className="text-sm font-medium text-gray-900">{rideData?.drop_location || rideData?.dropoff_location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={() => navigate('/ride')}
                className="w-full py-4 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
              >
                <ArrowLeft size={20} />
                <span>Back to Booking</span>
              </button>

              <button
                onClick={() => {
                  setShowSorryModal(false);
                  setSearchState('searching');
                  setTimeRemaining(180);
                  setRetryCount(0);
                }}
                className="w-full py-4 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 transition-colors flex items-center justify-center space-x-2"
              >
                <RefreshCw size={20} />
                <span>Try Again</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-2xl">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Ride Cancelled</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/ride')}
            className="px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
          >
            Book New Ride
          </button>
        </div>
      </div>
    );
  }

  // Driver found state
  if (searchState === 'found' && driver) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl p-8 text-center shadow-2xl mb-6">
            <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 text-white" strokeWidth={3} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Driver Found!</h2>
            <p className="text-gray-600 text-lg mb-6">Your ride is confirmed</p>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 mb-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {driver.name?.charAt(0)?.toUpperCase() || 'D'}
                </div>
                <div className="text-left flex-1">
                  <h3 className="text-xl font-bold text-gray-900">{driver.name}</h3>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold text-gray-700">4.9</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-xl p-3">
                  <p className="text-gray-500 mb-1">Vehicle</p>
                  <p className="font-bold text-gray-900 capitalize">{rideData?.vehicle_type}</p>
                </div>
                <div className="bg-white rounded-xl p-3">
                  <p className="text-gray-500 mb-1">Arrives in</p>
                  <p className="font-bold text-emerald-600">3 mins</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-white text-center text-sm">Redirecting to ride tracking...</p>
        </div>
      </div>
    );
  }

  // Searching state
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-gray-900/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-800 shadow-2xl">
          {/* Animated car icon */}
          <div className="relative w-32 h-32 mx-auto mb-6">
            <div className="absolute inset-0 border-4 border-emerald-500/30 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" style={{ animationDuration: '1.5s' }}></div>
            <div className="absolute inset-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
              <Car className="w-12 h-12 text-white animate-pulse" />
            </div>
          </div>

          {/* Timer */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Finding Your Driver</h2>
            <p className="text-gray-400 mb-3">
              {noDriversInitially
                ? 'Waiting for drivers to become available...'
                : 'Notifying available drivers near you...'}
            </p>
            <div className="inline-flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-full">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 font-mono font-bold">{formatTime(timeRemaining)}</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
                style={{ width: `${searchProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-3 mb-6">
            {searchingSteps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = idx === activeStep;
              const isCompleted = idx < activeStep;

              return (
                <div
                  key={idx}
                  className={`flex items-center space-x-3 p-3 rounded-xl transition-all ${isActive ? 'bg-emerald-500/20 border border-emerald-500/50' : 'bg-gray-800/50'
                    }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isActive ? 'bg-emerald-500' : isCompleted ? 'bg-emerald-500/50' : 'bg-gray-700'
                    }`}>
                    {isCompleted ? (
                      <Check className="w-4 h-4 text-white" />
                    ) : (
                      <StepIcon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                    )}
                  </div>
                  <span className={`text-sm font-medium ${isActive ? 'text-emerald-400' : 'text-gray-400'}`}>
                    {step.text}
                  </span>
                  {isActive && (
                    <Loader className="w-4 h-4 text-emerald-400 animate-spin ml-auto" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Ride details */}
          <div className="bg-gray-800/50 rounded-2xl p-4 mb-6 border border-gray-700">
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-3 h-3 bg-emerald-500 rounded-full mt-1"></div>
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-1">Pickup</p>
                  <p className="text-sm text-white font-medium">{rideData?.pickup_location}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-sm mt-1"></div>
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-1">Dropoff</p>
                  <p className="text-sm text-white font-medium">{rideData?.drop_location || rideData?.dropoff_location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fare */}
          {rideData?.total_fare && (
            <div className="flex items-center justify-between bg-gray-800/50 rounded-xl px-4 py-3 mb-6 border border-gray-700">
              <span className="text-gray-400">Estimated Fare</span>
              <span className="text-xl font-bold text-emerald-400">৳{rideData.total_fare}</span>
            </div>
          )}

          {/* Cancel button */}
          <button
            onClick={handleCancelRide}
            className="w-full py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-semibold transition-all border border-gray-700"
          >
            Cancel Search
          </button>
        </div>

        <p className="text-center text-gray-500 text-sm mt-4">
          {rideData?.ride_number ? `Ride #${rideData.ride_number}` : 'Searching'} • Waiting for driver...
        </p>
      </div>
    </div>
  );
};

export default SearchingDriverPage;