import { formatDate } from '../utils/dateUtils';

function ViewerOverlay({ patient, study, currentSeries, currentInstanceIndex, totalInstances, viewportInfo}) {
    
    if (totalInstances === 0) return null;

    return (
        <div className="viewer-writing">
            {/*Left is patient info, right is study info*/}
            <div className="viewer-writing-row">
                <div>
                    <div>Name: {patient.name}</div>
                    <div>HCN: {patient.hcn}</div>
                    <div>DOB: {formatDate(patient.dob)}</div>
                    <div>Gender: {patient.gender}</div>
                </div>

                <div className="viewer-writing-right">
                    <div>{study.description || 'Imaging Study'}</div>
                    <div>Modality: {currentSeries.modality}</div>
                    <div>{currentSeries ? `Series ${currentSeries.seriesNumber}: ${currentSeries.description}` : ''}</div>
                    <div>{formatDate(study.studyDate)}</div>
                </div>
            </div>

            {/* Bottom: L - Slice/Modality & R - Zoom/Window Level */}
            <div className="viewer-writing-row bottom">
                <div>
                    <div>Image: {currentInstanceIndex + 1} / {totalInstances}</div>
                    <div>Zoom: {Math.round((viewportInfo?.scale || 1) * 100)}%</div>
                </div>

                <div className="viewer-writing-right">
                    
                    <div> Window/Level: {Math.round(viewportInfo?.windowCenter ?? 0)} </div>
                    <div>WindowWidth: {Math.round(viewportInfo?.windowWidth ?? 0)}</div>
                </div>
            </div>
        </div>
    );
}

export default ViewerOverlay;