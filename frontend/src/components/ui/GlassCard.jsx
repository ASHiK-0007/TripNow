import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({
    children,
    className = '',
    delay = 0,
    padding = 'p-6',
    glowColor = 'emerald',
    onClick
}) => {
    const glowColors = {
        emerald: 'rgba(16, 185, 129, 0.15)',
        blue: 'rgba(59, 130, 246, 0.15)',
        purple: 'rgba(139, 92, 246, 0.15)',
        amber: 'rgba(245, 158, 11, 0.15)',
    };

    return (
        <motion.div
            className={`relative ${padding} rounded-2xl ${className}`}
            style={{
                background: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.8)',
                boxShadow: `0 8px 32px -8px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.6)`,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
            whileHover={{
                boxShadow: `0 12px 40px -8px ${glowColors[glowColor]}, 0 0 0 1px rgba(255, 255, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.8)`,
            }}
            onClick={onClick}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
