import React from 'react';

// Simple clean background - no blur, no annoying effects
const GlassBackground = ({ children }) => {
    return (
        <div
            className="min-h-screen relative"
            style={{
                background: 'linear-gradient(135deg, #FFFDF7 0%, #FFF8E7 25%, #FFFCF2 50%, #FFF9E6 75%, #FFFDF5 100%)',
            }}
        >
            {/* Subtle gradient orbs - no blur, just soft colors */}
            <div
                className="fixed top-0 left-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%)',
                }}
            />
            <div
                className="fixed top-1/4 right-0 w-80 h-80 rounded-full opacity-15 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, transparent 70%)',
                }}
            />
            <div
                className="fixed bottom-0 left-1/3 w-72 h-72 rounded-full opacity-15 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 70%)',
                }}
            />

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default GlassBackground;
