import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts';
import ChartTooltip from './ChartTooltip';

const COLORS = ['#2f81f7', '#238636', '#da3633', '#a371f7', '#f1e05a', '#f7812f', '#db61a2'];

const TopMakesChart = ({ data }) => {
    return (
        <div style={{ width: '100%', height: 350, minWidth: 0 }}>
            <ResponsiveContainer>
                <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" horizontal={true} vertical={true} />
                    <XAxis type="number" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                    <YAxis dataKey="make" type="category" width={100} stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                    <Tooltip cursor={{ fill: 'var(--surface-hover)' }} content={<ChartTooltip />} />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]} name="Vehicles" barSize={20}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TopMakesChart;
