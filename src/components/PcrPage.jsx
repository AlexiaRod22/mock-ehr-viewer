import {formatDate} from '../utils/dateUtils';
import { formatAddress } from '../utils/addressUtils';
import { formatHcn } from '../utils/hcnUtils';
import { calculateAge } from '../utils/ageUtils';
function PcrPage({patient}){
    return(
        <div className = "detail-page">
            <h2 className = "mb-3">PCR — Patient Information</h2>

            <div className = "detail-card">
                <div className = "detail-grid">
                    <div>
                        <strong>Name</strong>
                        <p>{patient.name}</p>
                    </div>

                    <div>
                        <strong>Health Card Number</strong>
                        <p>{formatHcn(patient.hcn)}</p>
                    </div>

                    <div>
                        <strong>Date of Birth</strong>
                        <p>{formatDate(patient.dob)}</p>
                    </div>

                    <div>
                        <strong>Age</strong>
                        <p>{calculateAge(patient.dob)}</p>
                    </div>

                    <div>
                        <strong>Gender</strong>
                        <p>{patient.gender}</p>
                    </div>

                    <div>
                        <strong>Address</strong>
                        <p style={{ whiteSpace: 'pre-line' }}>{formatAddress(patient.address)}</p>
                    </div>

                    <div>
                        <strong>Phone</strong>
                        <p>{patient.phone}</p>
                    </div>

                    <div>
                        <strong>Email</strong>
                        <p>{patient.email}</p>
                    </div>
                </div>  
            </div>
        </div>
    );
}

export default PcrPage;