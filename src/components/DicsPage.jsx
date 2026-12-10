import {useState, useEffect} from 'react';
import {getDicsStudies} from '../services/dicsService';
import {formatDate} from '../utils/dateUtils';

function DicsPage({patient, setCurrentPage, setSelectedStudy}){
    const [studies,setStudies] = useState([]);

    useEffect(() => {
        async function loadStudies(){
            const results = await getDicsStudies(patient.fhirId);

            setStudies(results);
        }
        loadStudies();
    }, []);

    return(
        <div className="detail-page">
            <h2>DICS</h2>

            <p>
                {studies.length}{' '} Results
            </p>
            

            {studies.map((study,index) => (
                <div
                    className="detail-card"
                    key={index}
                >
                    <strong>
                        {study.description}
                    </strong>

                    <p>
                        Number of Series:
                        {' '}
                        {study.seriesCount ?? 0}
                    </p>

                    <p>
                        Modality:
                        {' '}
                        {study.modality}
                    </p>

                    <p>
                        {formatDate(study.studyDate)}
                    </p>

                    <button onClick={() => {
                        setSelectedStudy(study);
                        setCurrentPage('imagingViewer');
                    }}>
                        View Images
                    </button>
                </div>
            ))}
        </div>

    );
}

export default DicsPage;