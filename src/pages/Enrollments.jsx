import { useEffect, useState } from 'react'
import { getEnrollments, buscarEnrollmentsPorStatus } from '../services/enrollmentService'
import Footer from '../components/Footer'

function Enrollments() {
  const [enrollments, setEnrollments] = useState([])
  const [cargando, setCargando] = useState(true)
  const [busqueda, setBusqueda] = useState('')

  useEffect(() => {
    async function cargarEnrollments() {
      setCargando(true)
      const data = await getEnrollments()
      setEnrollments(data)
      setCargando(false)
    }
    cargarEnrollments()
  }, [])

  useEffect(() => {
    async function buscar() {
      setCargando(true)
      const data = busqueda.trim() === ''
        ? await getEnrollments()
        : await buscarEnrollmentsPorStatus(busqueda)
      setEnrollments(data)
      setCargando(false)
    }

    const timeoutId = setTimeout(buscar, 400)
    return () => clearTimeout(timeoutId)
  }, [busqueda])

  return (
    <div>
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Enrollments</h1>
          <p className="text-slate-500 text-sm">Inscripciones registradas</p>
        </div>
        <button className="bg-sky-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-sky-600">
          + Nueva Inscripción
        </button>
      </header>

      <main>
        <input
          type="text"
          placeholder="Buscar por estado (ej: ACTIVE)..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-2 mb-6 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Estudiante</th>
                <th className="px-4 py-3 font-medium">Curso</th>
                <th className="px-4 py-3 font-medium">Fecha</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((e) => (
                <tr key={e.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">
                    {e.Student ? `${e.Student.first_Name} ${e.Student.last_Name}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {e.Course ? `${e.Course.Name} (${e.Course.Code})` : '—'}
                  </td>
                  <td className="px-4 py-3 text-slate-500">{e.enrollment_date}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-emerald-100 text-emerald-700">
                      {e.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-sky-600 hover:underline mr-3">Editar</button>
                    <button className="text-red-500 hover:underline">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!cargando && enrollments.length === 0 && (
            <p className="text-center text-slate-400 py-6 text-sm">No se encontraron inscripciones.</p>
          )}
          {cargando && (
            <p className="text-center text-slate-400 py-6 text-sm">Cargando...</p>
          )}
        </div>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  )
}

export default Enrollments