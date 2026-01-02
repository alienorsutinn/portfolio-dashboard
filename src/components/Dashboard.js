
'use client';
import React from 'react';
import WidgetCard from './WidgetCard';

const StatCard = ({ label, value, trend }) => (
    <WidgetCard>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.9rem' }}>{label}</p>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{value}</h2>
            </div>
            <div style={{
                color: trend.startsWith('+') ? '#4ade80' : '#f87171',
                background: trend.startsWith('+') ? 'rgba(74, 222, 128, 0.1)' : 'rgba(248, 113, 113, 0.1)',
                padding: '4px 8px',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: '600'
            }}>
                {trend}
            </div>
        </div>
    </WidgetCard>
);

const ActivityChart = () => (
    <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '12px', padding: '20px 0' }}>
        {[40, 65, 45, 80, 55, 90, 75, 85, 60, 95, 70, 80].map((h, i) => (
            <div key={i} style={{
                flex: 1,
                background: `linear-gradient(to top, var(--accent-primary), rgba(123, 97, 255, 0.2))`,
                height: `${h}%`,
                borderRadius: '4px',
                opacity: 0.8,
                transition: 'all 0.3s ease',
                cursor: 'pointer',
            }}
                onMouseEnter={(e) => e.target.style.opacity = '1'}
                onMouseLeave={(e) => e.target.style.opacity = '0.8'}
            />
        ))}
    </div>
);

const Dashboard = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Header Area */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Welcome back, Alienor</p>
                </div>
                <button style={{
                    background: 'var(--accent-primary)',
                    border: 'none',
                    color: 'white',
                    padding: '12px 24px',
                    borderRadius: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(123, 97, 255, 0.3)'
                }}>
                    Upload Data
                </button>
            </div>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                <StatCard label="Total Views" value="24.5k" trend="+12.5%" />
                <StatCard label="Engagement" value="89.2%" trend="+5.2%" />
                <StatCard label="New Followers" value="1,204" trend="+8.1%" />
            </div>

            {/* Main Content Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>

                {/* Main Chart */}
                <WidgetCard title="Activity Overview" className="glass-panel">
                    <ActivityChart />
                </WidgetCard>

                {/* Recent Items */}
                <WidgetCard title="Recent Notifications">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[1, 2, 3].map((i) => (
                            <div key={i} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '12px',
                                background: 'rgba(255,255,255,0.03)',
                                borderRadius: '12px'
                            }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-secondary)' }} />
                                <div>
                                    <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>New Project Created</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </WidgetCard>
            </div>
        </div>
    );
};

export default Dashboard;
