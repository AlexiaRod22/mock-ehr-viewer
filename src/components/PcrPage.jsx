import {formatDate} from '../utils/dateUtils';
import { formatAddress } from '../utils/addressUtils';
import { formatHcn } from '../utils/hcnUtils';
import { calculateAge } from '../utils/ageUtils';
function PcrPage({patient}){
    return(
        <div className = "detail-page">
            <h2 className = "mb-3">PCR — Patient Information</h2>

            <div className = "detail-card p-0 overflow-hidden shadow-none">
                <div className = "pcr-grid">
                    {/* Row 1: Demographics Headers */}
                    <div className="pcr-grid-header">Name</div>
                    <div className="pcr-grid-header">Health Card Number</div>
                    <div className="pcr-grid-header">Age</div>
                    <div className="pcr-grid-header">Date of Birth</div>
                    

                    {/* Row 2: Demographics Data */}
                    <div className="pcr-grid-data">{patient.name}</div>
                    <div className="pcr-grid-data">{formatHcn(patient.hcn)}</div>
                    <div className="pcr-grid-data">{calculateAge(patient.dob)}</div>
                    <div className="pcr-grid-data">{formatDate(patient.dob)}</div>
                    

                    {/* Row 3: Contact & Identity Headers */}
                    <div className="pcr-grid-header">Gender</div>
                    <div className="pcr-grid-header">Address</div>
                    <div className="pcr-grid-header">Phone</div>
                    <div className="pcr-grid-header">Email</div>

                    {/* Row 4: Contact & Identity Data */}
                    <div className="pcr-grid-data">{patient.gender}</div>
                    <div className="pcr-grid-data" style={{ whiteSpace: 'pre-line' }}>
                        {formatAddress(patient.address)}
                    </div>
                    <div className="pcr-grid-data">{patient.phone}</div>
                    <div className="pcr-grid-data">{patient.email}</div>
                </div>  
            </div>
        </div>
    );
}

export default PcrPage;