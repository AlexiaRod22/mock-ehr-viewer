import {useState, useRef, useEffect} from 'react';

import PatientCard from './PatientCard';
import {formatDate} from '../utils/dateUtils';

import { cornerstone } from '../utils/cornerstoneSetup';
import { getMappedStudy } from '../services/orthancService';

function ImagingViewerPage({ patient, study, setCurrentPage }) {

    const [orthancStudy, setOrthancStudy] = useState(null);
    const [selectedSeriesIndex, setSelectedSeriesIndex] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');

    const viewerRef = useRef(null);
    const dropdownRef = useRef(null);

    //get the study and load it + first of the series (redo anytime study is changed)
    useEffect(() => {
        const element = viewerRef.current;

        if (!element) return;

        cornerstone.enable(element);

        async function loadStudy(){
            try{
                setLoading(true);
                setErrorMsg('');

                const mappedStudy = await getMappedStudy(study?.orthancStudyId);

                if(!mappedStudy || mappedStudy.series.length === 0){
                    setErrorMsg('No DICOM series found');
                } else{
                    setOrthancStudy(mappedStudy);
                    setSelectedSeriesIndex(0);
                }

            }catch (error){
                console.error('Failed to load orthanc study:', error);
                setErrorMsg('Unable to connect to orthanc server.');

            }finally{
                setLoading(false);
            }
        }

        loadStudy();

        return() => {
            cornerstone.disable(element);
        };
        
    },[study]);

    const currentSeries = orthancStudy?.series?.[selectedSeriesIndex] || null;

        
    //Loads the series + its first instance (runs anytime new series selected)
    useEffect(() => {
        const element = viewerRef.current;
        const firstImageId = currentSeries?.imageIds?.[0];

        if (!element || !firstImageId) return;

        cornerstone.loadImage(firstImageId).then((image) => {
                cornerstone.displayImage(element, image);
            })
            .catch((error) => {
                console.error('Failed to render DICOM image:', error);
                setErrorMsg('Error rendering DICOM image.');
            });
    }, [currentSeries]);    



    return (
        <div className="detail-page">
            <button onClick={() => setCurrentPage('dics')}>
                ← Back to DICS
            </button>

            <h2>Diagnostic Imaging Viewer</h2>

            {patient && (
                <PatientCard patient = {patient}/>
            )}

            <div className="detail-card" style={{ marginBottom: '1.5rem' }}>
                <h3>{study?.description}</h3>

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

                    {currentSeries && orthancStudy?.series?.length === 1 && (
                        <span>
                            Series {currentSeries.seriesNumber} - {currentSeries.description} ({currentSeries.imageIds.length} images)
                        </span>
                    )}

                    {currentSeries && orthancStudy?.series?.length > 1 && (
                        <div className="dropdown">
                            <details ref={dropdownRef}>
                                <summary className="series-dropdown-trigger">
                                    <span>
                                        Series {currentSeries.seriesNumber} - {currentSeries.description} ({currentSeries.imageIds.length} images)
                                    </span>
                                    <span className="series-dropdown-arrow">▼</span>
                                </summary>

                                <ul className="oh-menu-list dropdown-text text-body dropdown-menu show">
                                    {orthancStudy.series.map((series, index) => (
                                        <li key={series.id}>
                                            <button
                                                type="button"
                                                className="dropdown-item"
                                                onClick={() => {
                                                    setSelectedSeriesIndex(index);
                                                    if (dropdownRef.current) {
                                                        dropdownRef.current.open = false;
                                                    }
                                                }}
                                            >
                                                Series {series.seriesNumber} - {series.description} ({series.imageIds.length} images)
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        </div>
                    )}
                </div>
            </div>

            <div className="detail-card">
                {loading &&(
                    <p> Loading study from orthanc... </p>
                )}
                {errorMsg &&(
                    <p>{errorMsg}</p>
                )}
                <div className = "xray-box" ref = {viewerRef} />
            </div>
        </div>
    );
}

export default ImagingViewerPage;