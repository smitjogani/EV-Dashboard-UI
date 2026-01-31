import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ChartTooltip from './ChartTooltip';

const AdoptionTrendChart = ({ data }) => {
    return (
        <div style={{ width: '100%', height: 350, minWidth: 0 }}>
            <ResponsiveContainer>
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2f81f7" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#2f81f7" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                    <XAxis dataKey="year" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} />
                    <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} />
                    <Tooltip content={<ChartTooltip />} />
                    <Area type="monotone" dataKey="count" stroke="#2f81f7" fillOpacity={1} fill="url(#colorCount)" name="Vehicles" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default AdoptionTrendChart;
