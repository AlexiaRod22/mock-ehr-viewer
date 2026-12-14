import {useState, useEffect} from 'react';
import {getOlisResults} from '../services/olisService';
import {formatDate} from '../utils/dateUtils';
import DataTable from './DataTable';

function OlisPage({patient}){
    const [labResults, setLabResults] = useState([]);

    useEffect(() => {
        async function loadResults(){
            const results = await getOlisResults(patient.fhirId);
            setLabResults(results);
        }

        if(patient?.fhirId) loadResults();
    }, [patient?.fhirId])

    const columns = [
        {
            key: 'date',
            label: 'Collection Date',
            sortable: true,
            nowrap: true,
            searchValue: (row) => formatDate(row.date),
            render: (row) => formatDate(row.date)
        },
        {
            key: 'testName',
            label: 'Test Name',
            sortable: true,
            render: (row) => row.testName
        },
        {
            key: 'value',
            label: 'Result',
            sortable: true,
            render: (row) => row.value
        },
        {
            key: 'unit',
            label: 'Units',
            sortable: true,
            render: (row) => row.unit || '—'
        },
        {
            key: 'status',
            label: 'Status',
            sortable: false,
            searchValue: () => 'Final',
            render: () => <span className="badge bg-success">Final</span>
        }
    ];

    return(
        <div className="detail-page">
            <h2 className = "mb-3">OLIS — Laboratory Results</h2>

            <DataTable
                columns={columns}
                data={labResults}
                searchPlaceholder="Search lab tests, dates, or values..."
                emptyMessage="No laboratory results found for this patient."
            />
        </div>
    );
}

export default OlisPage;