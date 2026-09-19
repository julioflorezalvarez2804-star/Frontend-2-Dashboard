import apiClient from './apiClient'

export const getStudents = async () => {
  const { data } = await apiClient.get('/students')
  return data
}

export const buscarEstudiantesPorNombre = async (query) => {
  const { data } = await apiClient.get('/students')
  const q = query.toLowerCase()
  return data.filter(
    (s) =>
      s.firstName.toLowerCase().includes(q) ||
      s.lastName.toLowerCase().includes(q)
  )
}

export const createStudent = async (student) => {
  const { data } = await apiClient.post('/students', student)
  return data
}

export const updateStudent = async (studentId, student) => {
  const { data } = await apiClient.put(`/students/${studentId}`, student)
  return data
}

export const deleteStudent = async (studentId) => {
  await apiClient.delete(`/students/${studentId}`)
  return true
}