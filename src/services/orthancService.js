const ORTHANC_BASE_URL = 'http://localhost:8042';

const INSTANCE_ID = '0001ddec-1fbf720d-5706bcab-ebef54b8-80b3f34e';

function getFirstInstanceUrl() {
    return `${ORTHANC_BASE_URL}/instances/${INSTANCE_ID}/file`;
}

export { getFirstInstanceUrl };