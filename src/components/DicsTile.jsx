import {useState, useEffect} from 'react';
import {getDicsStudies} from '../services/dicsService';
import {formatDate} from '../utils/dateUtils';

function DicsTile({patient}){
    const [studies,setStudies] = useState([]);

    useEffect(() => {
        async function loadStudies(){
            const results = await getDicsStudies(patient.fhirId);

            setStudies(results);
        }
        if (patient?.fhirId) {
            loadStudies();
        }
    }, [patient.fhirId]);

    return (
        <div className="tile">
            <div className="tile-header">
                <h4>DICS</h4>
                <span className="tile-count">
                    {studies.length} {' '}
                    Result 
                    {studies.length>1 && 's'}
                </span>
            </div>

            {studies.length === 0 ? (
                <div className="tile-row text-muted">No imaging studies found.</div>
            ) : (
                studies.map((study, index) => (
                    <div className="tile-row" key={study.studyId || index}>
                        <p><strong>{study.description}</strong></p>
                        <p>Number of Series: {study.seriesCount ?? 0}</p>
                        <p>Modality: {study.modality}</p>
                        <small className="text-muted">{formatDate(study.studyDate)}</small>
                    </div>
                ))
            )}
        </div>
    );
}

export default DicsTile;