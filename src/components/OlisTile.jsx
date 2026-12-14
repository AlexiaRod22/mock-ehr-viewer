import {useState, useEffect} from 'react';
import {getOlisResults} from '../services/olisService';
import {formatDate} from '../utils/dateUtils';

function OlisTile({patient}){
    const [labResults, setLabResults] = useState([]);

    useEffect(() => {
        async function loadResults(){
            const results = await getOlisResults(patient.fhirId);
            setLabResults(results);
        }

        if (patient?.fhirId) {
            loadResults();
        }
    }, [patient.fhirId])

    return(
        <div className="tile">
            <div className="tile-header">
                <h4>OLIS</h4>
                <span className="tile-count">
                    {labResults.length} {' '}
                    Result 
                    {labResults.length>1 && 's'}
                </span>
            </div>

            {labResults.length === 0 ? (
                <div className="tile-row text-muted">No lab results found.</div>
            ) : (
                labResults.map((result, index) => (
                    <div className="tile-row" key={index}>
                        <p><strong>{result.testName}</strong></p>
                        <p>{result.value} {result.unit}</p>
                        <p>{formatDate(result.date)}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default OlisTile;