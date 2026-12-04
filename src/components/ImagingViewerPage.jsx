import {useRef, useEffect} from 'react';

import PatientCard from './PatientCard';
import {formatDate} from '../utils/dateUtils';

import { cornerstone } from '../utils/cornerstoneSetup';
import { getFirstInstanceUrl } from '../services/orthancService';

function ImagingViewerPage({ patient, study, setCurrentPage }) {

    const viewerRef = useRef(null);

    useEffect(() => {
        const element = viewerRef.current;
        if (!element) return;

        // 1. Enable the HTML element for Cornerstone rendering
        cornerstone.enable(element);

        // 2. Use the relative /orthanc proxy URL to avoid CORS
        const imageId = 'wadouri:/orthanc/instances/0001ddec-1fbf720d-5706bcab-ebef54b8-80b3f34e/file';

        cornerstone.loadImage(imageId)
            .then((image) => {
                cornerstone.displayImage(element, image);
                console.log('Image loaded');
            })
            .catch((error) => {
                console.error('Cornerstone load error:', error);
            });

        // 3. Clean up when leaving the page
        return () => {
            cornerstone.disable(element);
        };
    }, []);

    return (
        <div className="detail-page">
            <button onClick={() => setCurrentPage('dics')}>
                ← Back to DICS
            </button>

            <h2>Diagnostic Imaging Viewer</h2>

            {patient && (
                <PatientCard patient = {patient}/>
            )}

            <div className="detail-card">
                <h3>{study?.description}</h3>

                <p>
                    <strong>Modality:</strong> {study?.modality}
                </p>

                <p>
                    <strong>Date:</strong> {formatDate(study?.studyDate)}
                </p>
            </div>

            <div className="detail-card">
                <div
                    ref = {viewerRef}
                    style={{
                        width: '100%',
                        height: '800px',
                        backgroundColor: 'black'
                    }}
                />
            </div>
        </div>
    );
}

export default ImagingViewerPage;