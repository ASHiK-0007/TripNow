import React from 'react';
import { motion } from 'framer-motion';

const AnimatedButton = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    type = 'button',
    icon: Icon,
    loading = false
}) => {
    const variants = {
        primary: {
            base: 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white',
            hover: 'hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.5)]',
            glow: 'rgba(16, 185, 129, 0.4)',
        },
        secondary: {
            base: 'bg-white/80 backdrop-blur-sm text-gray-800 border border-gray-200',
            hover: 'hover:bg-white hover:shadow-lg',
            glow: 'rgba(0, 0, 0, 0.1)',
        },
        dark: {
            base: 'bg-gray-900 text-white',
            hover: 'hover:bg-gray-800 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.4)]',
            glow: 'rgba(0, 0, 0, 0.3)',
        },
        outline: {
            base: 'bg-transparent border-2 border-emerald-500 text-emerald-600',
            hover: 'hover:bg-emerald-50',
            glow: 'rgba(16, 185, 129, 0.2)',
        }
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
        xl: 'px-10 py-5 text-xl',
    };

    const currentVariant = variants[variant];

    return (
        <motion.button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`
        relative overflow-hidden rounded-2xl font-bold
        transition-all duration-300 ease-out
        ${sizes[size]}
        ${currentVariant.base}
        ${currentVariant.hover}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
            whileHover={{
                scale: disabled ? 1 : 1.02,
                y: disabled ? 0 : -2,
            }}
            whileTap={{
                scale: disabled ? 1 : 0.98,
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                type: "spring",
                stiffness: 400,
                damping: 25
            }}
        >
            {/* Shine effect */}
            <motion.div
                className="absolute inset-0 opacity-0"
                style={{
                    background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)',
                }}
                whileHover={{
                    opacity: 1,
                    x: ['0%', '200%'],
                    transition: { duration: 0.6 }
                }}
            />

            {/* Button content */}
            <span className="relative z-10 flex items-center justify-center space-x-2">
                {loading ? (
                    <motion.div
                        className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                ) : (
                    <>
                        {Icon && <Icon size={20} />}
                        <span>{children}</span>
                    </>
                )}
            </span>
        </motion.button>
    );
};

export default AnimatedButton;
