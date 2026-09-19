import axios from 'axios';

const backendUrl = 'http://localhost:8080';

export const getStudents = async () => {
    const response = await axios.get(`${backendUrl}/students`);
    return response.data;
};

export const getStudentById = async (id) => {
    const response = await axios.get(`${backendUrl}/students/${id}`);
    return response.data;
};

export const createStudent = async (student) => {
    const response = await axios.post(`${backendUrl}/students`, student);
    return response.data;
};

export const updateStudent = async (id, student) => {
    const response = await axios.put(`${backendUrl}/students/${id}`, student);
    return response.data;
};

export const deleteStudent = async (id) => {
    const response = await axios.delete(`${backendUrl}/students/${id}`);
    return response.data;
};