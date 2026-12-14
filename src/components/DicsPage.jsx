import {useState, useEffect} from 'react';
import {getDicsStudies} from '../services/dicsService';
import {formatDate} from '../utils/dateUtils';
import DataTable from './DataTable';

function DicsPage({patient, setCurrentPage, setSelectedStudy}){
    const [studies,setStudies] = useState([]);

    useEffect(() => {
        async function loadStudies(){
            const results = await getDicsStudies(patient.fhirId);

            setStudies(results);
        }
        if (patient?.fhirId) {
            loadStudies();
        }
    }, [patient?.fhirId]);

    const columns = [
        {
            key: 'studyDate',
            label: 'Study Date',
            sortable: true,
            nowrap: true,
            searchValue: (row) => formatDate(row.studyDate),
            render: (row) => formatDate(row.studyDate)
        },
        {
            key: 'description',
            label: 'Study Name',
            sortable: true,
            render: (row) => row.description
        },
        {
            key: 'modality',
            label: 'Modality',
            sortable: true,
            render: (row) => row.modality || 'DICOM'
        },
        {
            key: 'seriesCount',
            label: 'Number of Series',
            sortable: true,
            render: (row) => row.seriesCount ?? 0
        },
        {
            key: 'action',
            label: 'Action',
            sortable: false,
            searchValue: () => '',
            render: (row) => (
                <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                        setSelectedStudy(row);
                        setCurrentPage('imagingViewer');
                    }}
                > 
                    View Images
                </button>
            )
        }
    ];

    return(
        <div className="detail-page">
            <h2 className="mb-3">DICS — Diagnostic Imaging Studies</h2>

            <DataTable
                columns={columns}
                data={studies}
                searchPlaceholder="Search studies, dates, or modality"
                emptyMessage="No diagnostic imaging studies found for this patient."
            />
        </div>

    );
}

export default DicsPage;