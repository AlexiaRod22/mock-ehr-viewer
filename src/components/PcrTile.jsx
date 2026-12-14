import {formatDate} from '../utils/dateUtils';
import { formatAddress } from '../utils/addressUtils';
import { formatHcn } from '../utils/hcnUtils';
import { calculateAge } from '../utils/ageUtils';

function PcrTile({patient}){
    return(
        <div className = "tile">
            <h3>PCR</h3>

            <p>Name:  {patient.name} </p>
            <p>HCN: {formatHcn(patient.hcn)}</p>
            <p>DOB: {formatDate(patient.dob)}</p>
            <p>Age: {calculateAge(patient.dob)}</p>
            <p>Gender: {patient.gender}</p>
            <p style={{ whiteSpace: 'pre-line' }}>Address: {formatAddress(patient.address)}</p>
            <p>Phone: {patient.phone}</p>
            <p>Email: {patient.email}</p>

        </div>
    );
}

export default PcrTile;