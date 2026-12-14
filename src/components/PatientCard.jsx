import {formatDate} from '../utils/dateUtils';
import { formatAddress } from '../utils/addressUtils';
import { formatHcn } from '../utils/hcnUtils';
import { calculateAge } from '../utils/ageUtils';

function PatientCard({patient}) {

    const age = calculateAge(patient.dob);

    return(
        <div className="card patient-card mb-4">
            <div className="card-body d-flex align-items-center gap-3">

                <div className="info d-flex flex-column flex-lg-row flex-grow-1 justify-content-between gap-3">
                    {/* Name, Gender & Age */}
                    <div className="d-flex flex-row">
                        <div style = {{paddingTop: '0.05rem', paddingRight: '0.5rem'}}>
                            <i className="fa-duotone fa-user"></i>
                        </div>
                        <div className="content">
                            <span className="label name">{patient.name}</span>
                            <div className="text-muted">
                                {patient.gender}{age !== null ? ` | ${age} years old` : ''}
                            </div>
                        </div>
                    </div>

                    {/* HCN */}
                    <div className="d-flex flex-row">
                        <div style = {{paddingTop: '0.05rem', paddingRight: '0.5rem'}}>
                            <i className="fas fa-fw fa-id-card text-primary"></i>
                        </div>
                        <div className="content text-nowrap">
                                <abbr title="Health card number">HCN: </abbr>
                                {formatHcn(patient.hcn)}
                        </div>
                    </div>

                    {/* DOB */}
                    <div className="d-flex flex-row">
                        <div style = {{paddingTop: '0.05rem', paddingRight: '0.25rem'}}>
                            <i className="fas fa-fw fa-calendar-alt text-primary"></i>
                        </div>
                        <div className="content text-nowrap">
                            <abbr title="Date of birth">DOB: </abbr>
                            {formatDate(patient.dob)}
                        </div>
                    </div>

                    {/* Address*/}
                    <div className="d-flex flex-row">
                        <div style = {{paddingTop: '0.05rem', paddingRight: '0.25rem'}}>
                            <i className="fas fa-fw fa-map-marker-alt text-primary"></i>
                        </div>
                        <div className="content text-nowrap">
                                <span className = "label">Address:  </span>
                                <span style={{ whiteSpace: 'pre-line' }}>{formatAddress(patient.address) || ''}</span>
                        </div>
                    </div>

                    {/* Contact Info*/}
                    <div className="d-flex flex-row">
                        <div style = {{paddingTop: '0.05rem', paddingRight: '0.5rem'}}>
                            <i className="fas fa-fw fa-phone text-primary"></i>
                        </div>
                        <div className="content text-nowrap">
                                <span className = "label">Contact:  </span>
                                <span>{patient.phone || ''}</span>
                                <span>{patient.email || ''}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PatientCard;