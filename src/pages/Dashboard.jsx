import { useEffect, useState } from 'react'
import { getStudents } from '../services/studentService'
import { getCourses } from '../services/courseService'
import { getEnrollments } from '../services/enrollmentService'
import StatCard from '../components/StatCard'

function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    enrollments: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const [students, courses, enrollments] = await Promise.all([
          getStudents(),
          getCourses(),
          getEnrollments(),
        ])
        setStats({
          students: students.length,
          courses: courses.length,
          enrollments: enrollments.length,
        })
      } catch (err) {
        console.log('ERROR DASHBOARD:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
      <p className="text-gray-500 mt-1">
        Bienvenido al Sistema de Gestión de Cursos
      </p>

      {loading ? (
        <p className="text-gray-400 mt-6">Cargando datos...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
         <StatCard title="Estudiantes" total={stats.students} color="indigo" />
         <StatCard title="Cursos" total={stats.courses} color="emerald" />
         <StatCard title="Matrículas" total={stats.enrollments} color="amber" />
        </div>
      )}
    </div>
  )
}

export default Dashboard