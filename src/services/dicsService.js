import { getMappedImagingStudies } from './fhirService';
import { getSeriesCount } from './orthancService';

async function getDicsStudies(patientId) {
    const studies = await getMappedImagingStudies(patientId);

    const studiesWithSeriesCount = await Promise.all(
        studies.map(async (study) => {
            const seriesCount = await getSeriesCount(study.orthancStudyId);
            return {
                ...study,
                seriesCount
            };
        })
    );

    return studiesWithSeriesCount;
}

export { getDicsStudies };