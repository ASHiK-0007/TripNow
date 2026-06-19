import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AnimatedInput = ({
    type = 'text',
    name,
    value,
    onChange,
    placeholder,
    icon: Icon,
    error,
    className = '',
    rightElement,
    delay = 0
}) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className="relative"
        >
            {/* Glow effect on focus */}
            <motion.div
                className="absolute -inset-0.5 rounded-2xl"
                initial={{ opacity: 0 }}
                animate={{
                    opacity: isFocused ? 1 : 0,
                    scale: isFocused ? 1 : 0.95,
                }}
                transition={{ duration: 0.2 }}
                style={{
                    background: error
                        ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(239, 68, 68, 0.1))'
                        : 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(59, 130, 246, 0.1))',
                    filter: 'blur(8px)',
                }}
            />

            <div className="relative">
                {Icon && (
                    <motion.div
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"
                        animate={{
                            color: isFocused ? '#10b981' : error ? '#ef4444' : '#9ca3af',
                            scale: isFocused ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.2 }}
                    >
                        <Icon size={20} />
                    </motion.div>
                )}

                <input
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className={`
            w-full ${Icon ? 'pl-12' : 'pl-4'} ${rightElement ? 'pr-12' : 'pr-4'} py-4
            bg-white/70 backdrop-blur-sm
            border-2 rounded-2xl
            text-gray-800 placeholder-gray-400
            focus:outline-none
            transition-all duration-300
            ${error
                            ? 'border-red-300 focus:border-red-500'
                            : 'border-gray-200/50 focus:border-emerald-400'
                        }
            ${className}
          `}
                    style={{
                        boxShadow: isFocused
                            ? '0 4px 20px -5px rgba(0, 0, 0, 0.1), inset 0 0 0 1px rgba(255,255,255,0.5)'
                            : '0 2px 10px -5px rgba(0, 0, 0, 0.05), inset 0 0 0 1px rgba(255,255,255,0.3)',
                    }}
                />

                {rightElement && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
                        {rightElement}
                    </div>
                )}
            </div>

            {/* Error message */}
            {error && (
                <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-sm text-red-500 flex items-center space-x-1"
                >
                    <span>⚠</span>
                    <span>{error}</span>
                </motion.p>
            )}
        </motion.div>
    );
};

export default AnimatedInput;
