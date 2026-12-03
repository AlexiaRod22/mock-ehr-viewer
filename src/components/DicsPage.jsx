import {useState, useEffect} from 'react';
import {getDicsStudies} from '../services/dicsService';
import {formatDate} from '../utils/dateUtils';

function DicsPage({patient}){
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
                        Description:
                        {' '}
                        {study.seriesDescription}
                    </p>

                    <p>
                        Modality:
                        {' '}
                        {study.modality}
                    </p>

                    <p>
                        {formatDate(study.studyDate)}
                    </p>

                    <button>
                        View Images
                    </button>
                </div>
            ))}
        </div>

    );
}

export default DicsPage;