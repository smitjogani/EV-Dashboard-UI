import React from 'react';
import {
    LayoutDashboard,
    BarChart2,
    FileText,
    Car,
    PieChart,
    LogOut,
    Zap,
    X
} from 'lucide-react';
import './layout.css';

const Sidebar = ({ isCollapsed, currentView, onNavigate, className, onClose }) => {
    const menuItems = [
        { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { id: 'vehicles', icon: <Car size={20} />, label: 'Vehicles' },
    ];

    return (
        <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${className || ''}`}>
            <div className="sidebar-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', justifyContent: isCollapsed ? 'center' : 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            backgroundColor: 'var(--primary-color)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                        }}>
                            <Zap size={20} color="#fff" fill="#fff" />
                        </div>
                        {!isCollapsed && <div className="logo-text" style={{ fontSize: '18px' }}>EV Analytics</div>}
                    </div>
                    {/* Close Button for Mobile via CSS display toggle */}
                    <button
                        className="mobile-close-btn"
                        onClick={onClose}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
                    >
                        <X size={24} color="var(--text-main)" />
                    </button>
                </div>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <div
                        key={item.id}
                        className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                        onClick={() => onNavigate && onNavigate(item.id)}
                    >
                        {item.icon}
                        <span className="nav-text">{item.label}</span>
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <a href="#" className="nav-item" style={{ color: 'var(--danger-color)' }}>
                    <LogOut size={20} />
                    <span className="nav-text">Logout</span>
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;
