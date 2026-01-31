import React, { useMemo } from 'react';
import { Activity, Zap, Car, BatteryCharging, MapPin } from 'lucide-react';
import { AdoptionTrendChart, DistributionChart, TopMakesChart } from '../components/charts';
import { StatsCard, DataTable } from '../components/common';
import { useEVData } from '../hooks/useEVData';

const Dashboard = ({ onNavigate }) => {
    const { data, loading, error } = useEVData('/data/Electric_Vehicle_Population_Data.csv');

    // Compute Statistics using useMemo for performance
    const stats = useMemo(() => {
        if (!data || data.length === 0) return null;

        const totalVehicles = data.length;

        // EV Type Distribution
        const bevCount = data.filter(r => r['Electric Vehicle Type'] === 'Battery Electric Vehicle (BEV)').length;
        const phevCount = data.filter(r => r['Electric Vehicle Type'] === 'Plug-in Hybrid Electric Vehicle (PHEV)').length;

        // Average Range (filtering out 0s which might be unknown)
        const validRangeVehicles = data.filter(r => r['Electric Range'] > 0);
        const avgRange = validRangeVehicles.length ? (validRangeVehicles.reduce((acc, curr) => acc + curr['Electric Range'], 0) / validRangeVehicles.length).toFixed(1) : 0;

        // Group by Year
        const yearCounts = {};
        data.forEach(r => {
            const year = r['Model Year'];
            if (year) {
                yearCounts[year] = (yearCounts[year] || 0) + 1;
            }
        });
        const adoptionTrend = Object.keys(yearCounts)
            .sort((a, b) => a - b)
            .map(year => ({ year, count: yearCounts[year] }));

        // Group by Make
        const makeCounts = {};
        data.forEach(r => {
            const make = r['Make'];
            if (make) {
                makeCounts[make] = (makeCounts[make] || 0) + 1;
            }
        });
        const topMakes = Object.entries(makeCounts)
            .map(([make, count]) => ({ make, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);

        // Unique Counties
        const uniqueCounties = new Set(data.map(r => r['County']).filter(Boolean)).size;

        return {
            totalVehicles,
            bevCount,
            phevCount,
            avgRange,
            adoptionTrend,
            topMakes,
            uniqueCounties
        };
    }, [data]);



    if (loading) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '20px' }}>
                <div className="loader" style={{ width: '48px', height: '48px', border: '5px solid var(--border-color)', borderBottomColor: 'var(--primary-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <h3 style={{ color: 'var(--text-muted)' }}>Loading Analytics Data...</h3>
                <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--danger-color)' }}>
                <h3>Error loading data: {error.message}</h3>
            </div>
        );
    }

    if (!stats) return null;

    return (
        <div style={{ maxWidth: '1600px', margin: '0 auto' }}>

            {/* Page Header */}
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>
                    Dashboard Overview
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
                    Comprehensive analytics of Electric Vehicle population and trends.
                </p>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                <StatsCard
                    title="Total Vehicles"
                    value={stats.totalVehicles.toLocaleString()}
                    subtext="Registered EVs"
                    icon={Car}
                    color="#3b82f6"
                />
                <StatsCard
                    title="Avg Electric Range"
                    value={`${stats.avgRange} mi`}
                    subtext="Battery Range"
                    icon={Zap}
                    color="#eab308"
                />
                <StatsCard
                    title="BEV Count"
                    value={stats.bevCount.toLocaleString()}
                    subtext={`All-Electric (${((stats.bevCount / stats.totalVehicles) * 100).toFixed(1)}%)`}
                    icon={BatteryCharging}
                    color="#10b981"
                />
                <StatsCard
                    title="Counties Covered"
                    value={stats.uniqueCounties}
                    subtext="Across State"
                    icon={MapPin}
                    color="#ef4444"
                />
            </div>

            {/* Main Charts Section */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>

                {/* Trend Chart */}
                {/* Trend Chart */}
                <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '18px' }}>EV Adoption Growth (Model Year)</h3>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '20px', lineHeight: '10px', paddingBottom: '10px' }}>
                            ...
                        </button>
                    </div>
                    <AdoptionTrendChart data={stats.adoptionTrend} />
                </div>

                {/* Top Makes Chart */}
                {/* Top Makes Chart */}
                <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '18px' }}>Top EV Manufacturers</h3>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '20px', lineHeight: '10px', paddingBottom: '10px' }}>
                            ...
                        </button>
                    </div>
                    <TopMakesChart data={stats.topMakes} />
                </div>
            </div>

            {/* Secondary Charts Section */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '18px' }}>Vehicle Type Distribution</h3>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '20px', lineHeight: '10px', paddingBottom: '10px' }}>
                            ...
                        </button>
                    </div>
                    <DistributionChart data={[
                        { name: 'BEV', value: stats.bevCount },
                        { name: 'PHEV', value: stats.phevCount }
                    ]} />
                </div>

                {/* Insights Panel - Updated to "Cards" style */}
                <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '18px' }}>Key Insights</h3>
                        <span style={{ fontSize: '13px', color: 'var(--text-muted)', cursor: 'pointer' }}>See all</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

                        {/* Insight 1: Market Dominance */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '14px',
                            borderRadius: '12px',
                            backgroundColor: 'rgba(59, 130, 246, 0.04)', // Very light blue
                        }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%', // Circle
                                backgroundColor: 'rgba(59, 130, 246, 0.1)', // Stronger light blue
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: '16px',
                                flexShrink: 0
                            }}>
                                <Activity size={20} color="#3b82f6" />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', color: 'var(--text-main)' }}>Market Dominance</h4>
                                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
                                    {stats.topMakes[0]?.make} captures {((stats.topMakes[0]?.count / stats.totalVehicles) * 100).toFixed(1)}% of the market.
                                </p>
                            </div>
                        </div>

                        {/* Insight 2: Technology Shift */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '14px',
                            borderRadius: '12px',
                            backgroundColor: 'rgba(16, 185, 129, 0.04)', // Very light green
                        }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: '16px',
                                flexShrink: 0
                            }}>
                                <Zap size={20} color="#10b981" />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', color: 'var(--text-main)' }}>Technology Shift</h4>
                                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
                                    Majority {((stats.bevCount / stats.totalVehicles) * 100).toFixed(0)}% are BEVs, showing a shift to fully electric.
                                </p>
                            </div>
                        </div>

                        {/* Insight 3: Growth Metric (Added for fullness) */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '14px',
                            borderRadius: '12px',
                            backgroundColor: 'rgba(234, 179, 8, 0.04)', // Very light yellow
                        }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(234, 179, 8, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: '16px',
                                flexShrink: 0
                            }}>
                                <BatteryCharging size={20} color="#eab308" />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', color: 'var(--text-main)' }}>Avg Range Efficiency</h4>
                                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
                                    Average fleet range is now {stats.avgRange} miles per charge.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Data Table */}
            <DataTable
                data={data}
                title="Recent Registrations"
                limit={5}
                showPagination={false}
                headerAction={
                    <button
                        onClick={() => onNavigate && onNavigate('vehicles')}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--primary-color)',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontSize: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                        }}
                    >
                        View All Vehicles
                    </button>
                }
            />
        </div>
    );
};

export default Dashboard;
