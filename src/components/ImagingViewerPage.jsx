import PatientCard from './PatientCard';
import {formatDate} from '../utils/dateUtils'

function ImagingViewerPage({ patient, study, setCurrentPage }) {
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
                    id="dicom-viewer"
                    style={{
                        width: '100%',
                        height: '600px',
                        backgroundColor: 'black'
                    }}
                />
            </div>
        </div>
    );
}

export default ImagingViewerPage;