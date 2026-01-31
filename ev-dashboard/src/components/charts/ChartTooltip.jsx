import React from 'react';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div style={{
                backgroundColor: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                padding: '12px',
                borderRadius: '8px',
                boxShadow: 'var(--shadow-lg)'
            }}>
                <p style={{ margin: 0, fontWeight: '600', color: 'var(--text-main)' }}>{label}</p>
                <p style={{ margin: '4px 0 0', color: 'var(--primary-color)' }}>
                    {`${payload[0].name}: ${payload[0].value.toLocaleString()}`}
                </p>
            </div>
        );
    }
    return null;
};

export default CustomTooltip;
