import { useEffect, useState } from 'react'
import { getCourses, buscarCursosPorNombre, createCourse, updateCourse, deleteCourse } from '../services/courseService'
import Button from '../components/Button'
import CourseFormModal from '../components/CourseFormModal'
import ConfirmDialog from '../components/ConfirmDialog'

function Courses() {
  const [courses, setCourses] = useState([])
  const [cargando, setCargando] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function recargar() {
    setCargando(true)
    try {
      const data = busqueda.trim() === '' ? await getCourses() : await buscarCursosPorNombre(busqueda)
      setCourses(data)
    } catch (err) {
      setErrorMsg(err.message)
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => { recargar() }, [])
  useEffect(() => {
    const t = setTimeout(recargar, 400)
    return () => clearTimeout(t)
  }, [busqueda])

  function handleNuevo() { setEditingCourse(null); setModalOpen(true) }
  function handleEditar(curso) { setEditingCourse(curso); setModalOpen(true) }

  async function handleSubmit(formData) {
    setSaving(true); setErrorMsg('')
    try {
      if (editingCourse) await updateCourse(editingCourse.id, formData)
      else await createCourse(formData)
      setModalOpen(false)
      await recargar()
    } catch (err) {
      setErrorMsg(err.response?.data?.message ?? err.message)
    } finally {
      setSaving(false)
    }
  }

  function handleEliminarClick(curso) { setDeleteTarget(curso) }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true); setErrorMsg('')
    try {
      await deleteCourse(deleteTarget.id)
      setDeleteTarget(null)
      await recargar()
    } catch (err) {
      setErrorMsg(err.response?.data?.message ?? err.message)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div>
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Cursos</h1>
          <p className="text-slate-500 text-sm">Cursos disponibles</p>
        </div>
        <Button onClick={handleNuevo}>Nuevo Curso</Button>
      </header>
      <main>
        <input type="text" placeholder="Buscar por nombre o código..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-2 mb-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        {errorMsg && <p className="text-sm text-red-500 mb-4">{errorMsg}</p>}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Código</th>
                <th className="px-4 py-3 font-medium">Capacidad</th>
                <th className="px-4 py-3 font-medium">Descripción</th>
                <th className="px-4 py-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((curso) => (
                <tr key={curso.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">{curso.name}</td>
                  <td className="px-4 py-3 text-slate-500">{curso.code}</td>
                  <td className="px-4 py-3 text-slate-500">{curso.maxCapacity}</td>
                  <td className="px-4 py-3 text-slate-500">{curso.description}</td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" className="mr-3" onClick={() => handleEditar(curso)}>Editar</Button>
                    <Button variant="ghost" className="!text-red-500" onClick={() => handleEliminarClick(curso)}>Eliminar</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!cargando && courses.length === 0 && <p className="text-center text-slate-400 py-6 text-sm">No se encontraron cursos.</p>}
          {cargando && <p className="text-center text-slate-400 py-6 text-sm">Cargando...</p>}
        </div>
      </main>
      <CourseFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialData={editingCourse} saving={saving} />
      <ConfirmDialog isOpen={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} onConfirm={handleConfirmDelete} confirming={deleting}
        title="Eliminar curso" message={deleteTarget ? `¿Seguro que quieres eliminar el curso "${deleteTarget.name}"? Esta acción no se puede deshacer.` : ''} />
    </div>
  )
}

export default Courses