import apiClient from './apiClient'
import { getStudents } from './studentService'
import { getCourses } from './courseService'

async function enrichEnrollments(enrollments) {
  const [students, courses] = await Promise.all([getStudents(), getCourses()])
  const studentsById = Object.fromEntries(students.map((s) => [s.id, s]))
  const coursesById = Object.fromEntries(courses.map((c) => [c.id, c]))

  return enrollments.map((e) => ({
    ...e,
    student: studentsById[e.studentId] ?? null,
    course: coursesById[e.courseId] ?? null,
  }))
}

export const getEnrollments = async () => {
  const { data } = await apiClient.get('/enrollments')
  return enrichEnrollments(data)
}

export const buscarEnrollmentsPorStatus = async (query) => {
  const { data } = await apiClient.get('/enrollments')
  const q = query.toLowerCase()
  const filtered = data.filter((e) => e.status.toLowerCase().includes(q))
  return enrichEnrollments(filtered)
}

export const createEnrollment = async (enrollment) => {
  const { data } = await apiClient.post('/enrollments', enrollment)
  return data
}

export const updateEnrollment = async (id, enrollment) => {
  const { data } = await apiClient.put(`/enrollments/${id}`, enrollment)
  return data
}

export const cancelEnrollment = async (id) => {
  const { data } = await apiClient.patch(`/enrollments/${id}/cancel`)
  return data
}

export const deleteEnrollment = async (id) => {
  await apiClient.delete(`/enrollments/${id}`)
  return true
}