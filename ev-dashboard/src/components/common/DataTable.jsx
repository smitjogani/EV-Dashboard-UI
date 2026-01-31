import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Search, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

const DataTable = ({ data, title, limit, showPagination = true, headerAction }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const rowsPerPage = limit || 15;

    // Search/Filter Logic
    const filteredData = useMemo(() => {
        let processedData = data;

        if (searchTerm) {
            const lowerTerm = searchTerm.toLowerCase();
            processedData = processedData.filter(row =>
                (row['Make'] && String(row['Make']).toLowerCase().includes(lowerTerm)) ||
                (row['Model'] && String(row['Model']).toLowerCase().includes(lowerTerm)) ||
                (row['City'] && String(row['City']).toLowerCase().includes(lowerTerm)) ||
                (row['VIN (1-10)'] && String(row['VIN (1-10)']).toLowerCase().includes(lowerTerm))
            );
        }

        if (sortConfig.key) {
            processedData = [...processedData].sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }

        return processedData;
    }, [data, searchTerm, sortConfig]);

    // Pagination Logic
    const totalPages = Math.ceil(filteredData.length / rowsPerPage);
    const currentData = useMemo(() => {
        if (!showPagination && limit) {
            return filteredData.slice(0, limit);
        }
        const firstPageIndex = (currentPage - 1) * rowsPerPage;
        const lastPageIndex = firstPageIndex + rowsPerPage;
        return filteredData.slice(firstPageIndex, lastPageIndex);
    }, [filteredData, currentPage, limit, showPagination, rowsPerPage]);

    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (name) => {
        if (sortConfig.key !== name) return <ArrowUpDown size={14} color="var(--text-muted)" />;
        if (sortConfig.direction === 'asc') return <ArrowUp size={14} color="var(--primary-color)" />;
        return <ArrowDown size={14} color="var(--primary-color)" />;
    };

    return (
        <div className="glass-panel" style={{
            padding: '20px',
            marginTop: '24px',
            borderRadius: '16px'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
                <h3 style={{ margin: 0, color: 'var(--text-main)' }}>{title || "Detailed Vehicle Data"}</h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {headerAction}

                    {/* Search Bar */}
                    {showPagination && (
                        <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
                            <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                            <input
                                type="text"
                                placeholder="Search by Make, Model, City, or VIN..."
                                value={searchTerm}
                                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                                style={{
                                    width: '100%',
                                    padding: '10px 10px 10px 38px',
                                    borderRadius: '6px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'var(--bg-color)',
                                    color: 'var(--text-main)',
                                    outline: 'none',
                                    fontSize: '14px'
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', borderRadius: '8px', overflow: 'hidden' }}>
                    <thead style={{ backgroundColor: 'rgba(255,255,255,0.3)' }}>
                        <tr>
                            <th style={thStyle}> <div style={thContentStyle}>ID</div></th>
                            <th style={thStyle} onClick={() => requestSort('VIN (1-10)')}> <div style={thContentStyle}>VIN {getSortIcon('VIN (1-10)')}</div></th>
                            <th style={thStyle} onClick={() => requestSort('Make')}> <div style={thContentStyle}>Make {getSortIcon('Make')}</div></th>
                            <th style={thStyle} onClick={() => requestSort('Model')}> <div style={thContentStyle}>Model {getSortIcon('Model')}</div></th>
                            <th style={thStyle} onClick={() => requestSort('Model Year')}> <div style={thContentStyle}>Year {getSortIcon('Model Year')}</div></th>
                            <th style={thStyle} onClick={() => requestSort('Electric Vehicle Type')}> <div style={thContentStyle}>Type {getSortIcon('Electric Vehicle Type')}</div></th>
                            <th style={thStyle} onClick={() => requestSort('Electric Range')}> <div style={thContentStyle}>Range (mi) {getSortIcon('Electric Range')}</div></th>
                            <th style={thStyle} onClick={() => requestSort('City')}> <div style={thContentStyle}>City {getSortIcon('City')}</div></th>
                            <th style={thStyle} onClick={() => requestSort('State')}> <div style={thContentStyle}>State {getSortIcon('State')}</div></th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentData.length > 0 ? (
                            currentData.map((row, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s' }} className="table-row">
                                    <td style={{ ...tdStyle, color: 'var(--text-muted)', fontWeight: '500' }}>
                                        {(currentPage - 1) * rowsPerPage + index + 1}
                                    </td>
                                    <td style={tdStyle}>{row['VIN (1-10)']}</td>
                                    <td style={tdStyle}>{row['Make']}</td>
                                    <td style={tdStyle}>{row['Model']}</td>
                                    <td style={tdStyle}>{row['Model Year']}</td>
                                    <td style={tdStyle}>
                                        <span style={{
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            backgroundColor: row['Electric Vehicle Type'] === 'Battery Electric Vehicle (BEV)' ? 'rgba(35, 134, 54, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                            color: row['Electric Vehicle Type'] === 'Battery Electric Vehicle (BEV)' ? '#15803d' : '#1d4ed8',
                                            fontSize: '11px',
                                            fontWeight: '600'
                                        }}>
                                            {row['Electric Vehicle Type'] === 'Battery Electric Vehicle (BEV)' ? 'BEV' : 'PHEV'}
                                        </span>
                                    </td>
                                    <td style={tdStyle}>{row['Electric Range']}</td>
                                    <td style={tdStyle}>{row['City']}</td>
                                    <td style={tdStyle}>{row['State']}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="9" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                    No results found matching "{searchTerm}"
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            {showPagination && (

                <div className="pagination-footer">
                    <div style={{ minWidth: '200px' }}>
                        Showing {filteredData.length > 0 ? (currentPage - 1) * rowsPerPage + 1 : 0} to {Math.min(currentPage * rowsPerPage, filteredData.length)} of {filteredData.length} entries
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            style={btnStyle(currentPage === 1)}
                        >
                            <ChevronLeft size={16} />
                        </button>

                        <div style={{
                            padding: '6px 12px',
                            backgroundColor: 'rgba(255,255,255,0.4)',
                            borderRadius: '6px',
                            border: '1px solid var(--border-color)',
                            whiteSpace: 'nowrap'
                        }}>
                            Page {currentPage} of {Math.max(1, totalPages)}
                        </div>

                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            style={btnStyle(currentPage === totalPages || totalPages === 0)}
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const thStyle = {
    padding: '12px 16px',
    textAlign: 'left',
    borderBottom: '1px solid var(--border-color)',
    color: 'var(--text-muted)',
    fontSize: '12px',
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: '0.05em',
    cursor: 'pointer',
    userSelect: 'none'
};

const thContentStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
};

const tdStyle = {
    padding: '12px 16px',
    color: 'var(--text-main)',
    fontSize: '14px'
};

const btnStyle = (disabled) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px 10px',
    borderRadius: '6px',
    border: '1px solid var(--border-color)',
    backgroundColor: disabled ? 'transparent' : 'rgba(255,255,255,0.4)',
    color: disabled ? 'var(--text-muted)' : 'var(--text-main)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1
});

export default DataTable;
