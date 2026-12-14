import {formatDate} from '../utils/dateUtils';
import { formatAddress } from '../utils/addressUtils';
import { formatHcn } from '../utils/hcnUtils';
import { calculateAge } from '../utils/ageUtils';

function PcrTile({patient}){
    return(
        <div className="tile">
            <div className="tile-header">
                <h4>PCR</h4>
            </div>

            <div className="tile-row">
                <strong>Name:</strong> {patient.name}
            </div>
            <div className="tile-row">
                <strong>HCN:</strong> {formatHcn(patient.hcn)}
            </div>
            <div className="tile-row">
                <strong>DOB:</strong> {formatDate(patient.dob)}
            </div>
            <div className="tile-row">
                <strong>Age:</strong> {calculateAge(patient.dob)}
            </div>
            <div className="tile-row">
                <strong>Gender:</strong> {patient.gender}
            </div>
            <div className="tile-row" style={{ whiteSpace: 'pre-line' }}>
                <strong>Address:</strong> {formatAddress(patient.address)}
            </div>
            <div className="tile-row">
                <strong>Phone:</strong> {patient.phone}
            </div>
            <div className="tile-row">
                <strong>Email:</strong> {patient.email}
            </div>
        </div>
    );
}

export default PcrTile;