import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:3000/patients';

async function getAllPatients() {
    const response = await axios.get('/');
    return response.data;
}

async function getPatientById(id) {
    const response = await axios.get(`/${id}`);
    return response.data;
}

async function createNewPatient(patient) {
    const response = await axios.post('/', patient);
    return response.data;
}

async function updatePatient(id, newPatientData) {
    const response = await axios.put(`/${id}`, newPatientData);
    return response.data;
}

async function deletePatient(id) {
    const response = await axios.delete(`/${id}`);
    return response.data;
}

export { 
    getAllPatients,
    getPatientById,
    createNewPatient,
    updatePatient,
    deletePatient
}