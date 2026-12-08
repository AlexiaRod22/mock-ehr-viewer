import { useRef } from 'react';
import { formatDate } from '../utils/dateUtils';

function StudyHeaderCard({study, orthancStudy, currentSeries, handleSelectSeries}) {
    const dropdownRef = useRef(null);
    const seriesList = orthancStudy?.series || [];

    const handleSeriesClick = (index) => {
        handleSelectSeries(index);
        if (dropdownRef.current) {
            dropdownRef.current.open = false;
        }
    };

    return (
        <div className="detail-card" style={{ marginBottom: '1.5rem' }}>
            <h3>{study?.description || orthancStudy?.description || 'Imaging Study'}</h3>

            <p>
                <strong>Modality:</strong> {currentSeries?.modality || study?.modality}
            </p>

            <p>
                <strong>Date:</strong> {formatDate(study?.studyDate)}
            </p>

            <div className="d-flex flex-row align-items-center gap-2">
                <p className="mb-0">
                    <strong>Current Series:</strong>
                </p>

                {!currentSeries && (
                    <span>Loading...</span>
                )}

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
            </div>
        </div>
    );
}

export default StudyHeaderCard;