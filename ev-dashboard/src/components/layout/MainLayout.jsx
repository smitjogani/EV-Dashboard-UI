import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import './layout.css';

const MainLayout = ({ children, currentView, onNavigate }) => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const toggleSidebar = () => {
        if (window.innerWidth <= 768) {
            setIsMobileOpen(!isMobileOpen);
        } else {
            setIsSidebarCollapsed(!isSidebarCollapsed);
        }
    };

    const handleNavigate = (view) => {
        onNavigate && onNavigate(view);
        setIsMobileOpen(false); // Auto-close on mobile
    };

    return (
        <div className="layout-container">
            {isMobileOpen && <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 45 }} onClick={() => setIsMobileOpen(false)} />}
            <Sidebar
                isCollapsed={isMobileOpen ? false : isSidebarCollapsed}
                currentView={currentView}
                onNavigate={handleNavigate}
                className={isMobileOpen ? 'mobile-open' : ''}
                onClose={() => setIsMobileOpen(false)}
            />
            <div className={`main-content ${isSidebarCollapsed ? 'expanded' : ''}`}>
                <Header
                    toggleSidebar={toggleSidebar}
                    isCollapsed={isSidebarCollapsed}
                />
                <main className="page-content">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
