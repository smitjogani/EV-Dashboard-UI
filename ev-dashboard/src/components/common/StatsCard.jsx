import React from 'react';
import { TrendingUp } from 'lucide-react';

const StatsCard = ({ title, value, subtext, icon: Icon, color }) => {
    return (
        <div className="glass-panel" style={{
            borderRadius: '16px', // Increasing radius for better aesthetic
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {title}
                </h3>
                {Icon && <Icon size={20} color={color || 'var(--primary-color)'} />}
            </div>

            <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--text-main)' }}>
                {value}
            </div>

            {subtext && (
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {subtext}
                </div>
            )}

            {/* Decorative gradient glow */}
            <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '100px',
                height: '100px',
                background: `radial-gradient(circle, ${color || 'var(--primary-color)'} 0%, transparent 70%)`,
                opacity: 0.1,
                pointerEvents: 'none'
            }} />
        </div>
    );
};

export default StatsCard;
