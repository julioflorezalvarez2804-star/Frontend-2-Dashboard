import apiClient from './apiClient'

export const getCourses = async () => {
  const { data } = await apiClient.get('/courses')
  return data
}

export const buscarCursosPorNombre = async (query) => {
  const { data } = await apiClient.get('/courses')
  const q = query.toLowerCase()
  return data.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q)
  )
}

export const createCourse = async (course) => {
  const { data } = await apiClient.post('/courses', course)
  return data
}

export const updateCourse = async (courseId, course) => {
  const { data } = await apiClient.put(`/courses/${courseId}`, course)
  return data
}

export const deleteCourse = async (courseId) => {
  await apiClient.delete(`/courses/${courseId}`)
  return true
}