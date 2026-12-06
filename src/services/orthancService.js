const ORTHANC_BASE_URL = '/orthanc'; //Using the proxy


//getters
async function getFirstStudyId() {
    const response = await fetch(`${ORTHANC_BASE_URL}/studies`);
    const studyIds = await response.json();

    return studyIds?.[0] || null;
}

async function getStudyById(studyId) {
    const response = await fetch(`${ORTHANC_BASE_URL}/studies/${studyId}`);

    const data = response.json();

    return data;
}

async function getSeriesById(seriesId) {
    const response = await fetch(`${ORTHANC_BASE_URL}/series/${seriesId}`);
    
    const data = response.json();
    
    return data;
}

async function getInstancesBySeriesId(seriesId) {
    const response = await fetch(`${ORTHANC_BASE_URL}/series/${seriesId}/instances`);
    
    const data = response.json();
    
    return data;
}

//Mappers

function sortByInstanceNumber(instances) {
    const sortedInstances = instances.sort((a, b) => {
        const numA = parseInt(a.MainDicomTags?.InstanceNumber || '0', 10);
        const numB = parseInt(b.MainDicomTags?.InstanceNumber || '0', 10);
        return numA - numB;
    });

    return sortedInstances;
}

function mapInstanceToImageId(instance) {
    return `wadouri:${ORTHANC_BASE_URL}/instances/${instance.ID}/file`;
}

function mapSeries(seriesResource, instances, seriesIndex) {
    const sortedInstances = sortByInstanceNumber(instances);

    return {
        id: seriesResource.ID,
        seriesNumber: seriesResource.MainDicomTags?.SeriesNumber || `${seriesIndex + 1}`,
        description: seriesResource.MainDicomTags?.SeriesDescription || `Series ${seriesIndex + 1}`,
        modality: seriesResource.MainDicomTags?.Modality || 'Unknown',
        imageIds: sortedInstances.map(mapInstanceToImageId)
    };
}

// Main func

async function getMappedStudy(orthancStudyId) {
    const targetStudyId = orthancStudyId || await getFirstStudyId(); //from hapi otherwise take first (for testing)
    
    if (!targetStudyId) return null; //if no studies in orthanc

    const studyData = await getStudyById(targetStudyId);

    const seriesList = await Promise.all(
        studyData.Series.map(async (seriesId, index) => {
            const [seriesData, instances] = await Promise.all([getSeriesById(seriesId), getInstancesBySeriesId(seriesId)]);

            return mapSeries(seriesData, instances, index);
        })
    );

    seriesList.sort((a, b) => parseInt(a.seriesNumber, 10) - parseInt(b.seriesNumber, 10));

    return {
        id: targetStudyId,
        description: studyData.MainDicomTags?.StudyDescription || 'DICOM Study',
        series: seriesList
    };
}

export { getFirstStudyId, getStudyById, getSeriesById, getInstancesBySeriesId, getMappedStudy};
