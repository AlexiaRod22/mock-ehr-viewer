import { useState } from 'react';

function DataTable({ columns, data, searchPlaceholder = 'Search table...', emptyMessage = 'No records found.' }) {
    const [searchText, setSearchText] = useState('');
    const [sortKey, setSortKey] = useState('');
    const [sortOrder, setSortOrder] = useState(''); // 'asc' | 'desc' | ''

    // goes thorugh search order asc, desc, stop
    const handleSort = (key) => {
        if (sortKey !== key) {
            setSortKey(key);
            setSortOrder('asc');
        } else {
            const nextOrder = sortOrder === 'asc' ? 'desc' : sortOrder === 'desc' ? '' : 'asc';
            setSortOrder(nextOrder);
            if (!nextOrder) setSortKey('');
        }
    };

    // filter rows
    const filteredRows = data.filter((row) => {
        if (!searchText.trim()) return true;
        const allText = columns
            .map((col) => (col.searchValue ? col.searchValue(row) : row[col.key]))
            .join(' ')
            .toLowerCase();
        return allText.includes(searchText.toLowerCase());
    });

    // sort filtered rows else keep og
    const displayedRows = sortOrder && sortKey
        ? [...filteredRows].sort((a, b) => {
            const valA = a[sortKey] ?? '';
            const valB = b[sortKey] ?? '';

            if (typeof valA === 'number' && typeof valB === 'number') {
                return sortOrder === 'asc' ? valA - valB : valB - valA;
            }
            const strA = String(valA).toLowerCase();
            const strB = String(valB).toLowerCase();
            if (strA < strB) return sortOrder === 'asc' ? -1 : 1;
            if (strA > strB) return sortOrder === 'asc' ? 1 : -1;
            return 0;
        })
        : filteredRows;

    const renderSortIcon = (colKey) => {
        if (sortKey !== colKey || !sortOrder) {
            return <i className="fas fa-sort text-muted ms-1" style={{ fontSize: '0.8rem' }}></i>;
        }
        return sortOrder === 'asc'
            ? <i className="fas fa-sort-up text-primary ms-1"></i>
            : <i className="fas fa-sort-down text-primary ms-1"></i>;
    };

    return (
        <div>
            {/* Search Bar */}
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div className="oh-search-wrapper">
                    <input
                        type="text"
                        className="form-control"
                        placeholder={searchPlaceholder}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                    <i className="fas fa-search search-icon"></i>
                </div>

                <span className="text-muted">
                    Showing <strong>{displayedRows.length}</strong> of <strong>{data.length}</strong> results
                </span>
            </div>

            {/* Striped Ontario Health Table */}
            <div className="detail-card p-0 overflow-hidden shadow-none">
                <div className="table-responsive">
                    <table className="table table-hover mb-0 oh-table">
                        <thead>
                            <tr>
                                {columns.map((col) => {
                                    const isSorted = sortKey === col.key && Boolean(sortOrder);
                                    return (
                                        <th
                                            key={col.key}
                                            data-key={col.key}
                                            className={`${col.sortable ? 'cursor-pointer' : ''} ${isSorted ? 'active-sort' : ''}`.trim()}
                                            onClick={col.sortable ? () => handleSort(col.key) : undefined}
                                        >
                                            {col.label}
                                            {col.sortable && renderSortIcon(col.key)}
                                        </th>
                                    );
                                })}
                            </tr>
                        </thead>
                        <tbody>
                            {displayedRows.length === 0 ? (
                                <tr>
                                    <td colSpan={columns.length} className="text-center text-muted py-4">
                                        {emptyMessage}
                                    </td>
                                </tr>
                            ) : (
                                displayedRows.map((row, rowIndex) => (
                                    <tr key={row.id || row.studyId || rowIndex}>
                                        {columns.map((col) => (
                                            <td key={col.key} className={col.nowrap ? 'text-nowrap' : ''}>
                                                {col.render ? col.render(row) : row[col.key]}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default DataTable;