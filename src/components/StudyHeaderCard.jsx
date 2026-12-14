import { useRef, useEffect } from 'react';
import { formatDate } from '../utils/dateUtils';

function StudyHeaderCard({study, orthancStudy, currentSeries, handleSelectSeries}) {
    const dropdownRef = useRef(null);
    const seriesList = orthancStudy?.series || [];
    
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                dropdownRef.current.open = false;
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSeriesClick = (index) => {
        handleSelectSeries(index);
        if (dropdownRef.current) {
            dropdownRef.current.open = false;
        }
    };


    return (
        <div className="mb-4">
            <h3 className="mb-3" style = {{textAlign: 'center'}}>Diagnostic Image</h3>

            <div className="detail-card p-0 shadow-none study-table-card">
                <table className="table mb-0 oh-table oh-table-static">
                    <thead>
                        <tr>
                            <th>Study</th>
                            <th>Current Series</th>
                            <th>Number of Series</th>
                            <th>Modality</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                {study?.description || orthancStudy?.description || 'Imaging Study'}
                            </td>

                            <td>
                                {!currentSeries && <span></span>}

                                {currentSeries && seriesList.length === 1 && (
                                    <span>
                                        Series {currentSeries.seriesNumber} - {currentSeries.description}
                                    </span>
                                )}

                                {currentSeries && seriesList.length > 1 && (
                                    <div className="dropdown">
                                        <details ref={dropdownRef}>
                                            <summary className="series-dropdown-trigger">
                                                <span>
                                                    Series {currentSeries.seriesNumber} - {currentSeries.description}
                                                </span>
                                                <span className="series-dropdown-arrow">▼</span>
                                            </summary>

                                            <ul className="oh-menu-list dropdown-text text-body dropdown-menu show">
                                                {seriesList.map((series, index) => (
                                                    <li key={series.id}>
                                                        <button
                                                            type="button"
                                                            className="dropdown-item"
                                                            onClick={() => handleSeriesClick(index)}
                                                        >
                                                            Series {series.seriesNumber} - {series.description}
                                                        </button>
                                                    </li>
                                                ))}
                                            </ul>
                                        </details>
                                    </div>
                                )}
                            </td>

                            <td>{seriesList.length}</td>

                            <td>{currentSeries?.modality || study?.modality || 'DICOM'}</td>

                            <td className="text-nowrap">{formatDate(study?.studyDate)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default StudyHeaderCard;
        