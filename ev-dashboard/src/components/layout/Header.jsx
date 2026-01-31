import React from 'react';
import { Search, Menu, ChevronDown, User } from 'lucide-react';
import './layout.css';

const Header = ({ toggleSidebar, isCollapsed }) => {
    return (
        <header className="top-header">
            <div className="header-left">
                <button className="toggle-btn" onClick={toggleSidebar}>
                    <Menu size={24} />
                </button>

            </div>
        </header>
    );
};

export default Header;
