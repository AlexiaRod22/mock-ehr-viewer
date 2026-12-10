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
        loadStudies();
    }, []);

    return(
        <div className="tile">
            <h3>DICS</h3>

            <p>
                {studies.length}{' '} Results
            </p>
            



            {studies.map((study,index) => (
                <div
                    className="result-card"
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
                </div>
            ))}
        </div>

    );
}

export default DicsTile;