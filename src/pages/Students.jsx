import { useEffect, useState } from 'react'
import { getStudents, buscarEstudiantesPorNombre, createStudent, updateStudent, deleteStudent } from '../services/studentService'
import Button from '../components/Button'
import StudentFormModal from '../components/StudentFormModal'
import ConfirmDialog from '../components/ConfirmDialog'

function Students() {
  const [students, setStudents] = useState([])
  const [cargando, setCargando] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState(null)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function recargar() {
    setCargando(true)
    try {
      const data = busqueda.trim() === '' ? await getStudents() : await buscarEstudiantesPorNombre(busqueda)
      setStudents(data)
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

  function handleNuevo() { setEditingStudent(null); setModalOpen(true) }
  function handleEditar(est) { setEditingStudent(est); setModalOpen(true) }

  async function handleSubmit(formData) {
    setSaving(true); setErrorMsg('')
    try {
      if (editingStudent) await updateStudent(editingStudent.id, formData)
      else await createStudent(formData)
      setModalOpen(false)
      await recargar()
    } catch (err) {
      setErrorMsg(err.response?.data?.message ?? err.message)
    } finally {
      setSaving(false)
    }
  }

  function handleEliminarClick(est) { setDeleteTarget(est) }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true); setErrorMsg('')
    try {
      await deleteStudent(deleteTarget.id)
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
          <h1 className="text-2xl font-bold text-slate-800">Estudiantes</h1>
          <p className="text-slate-500 text-sm">Gestión de estudiantes registrados</p>
        </div>
        <Button onClick={handleNuevo}>Nuevo Estudiante</Button>
      </header>
      <main>
        <input type="text" placeholder="Buscar por nombre o apellido..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-2 mb-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        {errorMsg && <p className="text-sm text-red-500 mb-4">{errorMsg}</p>}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Apellido</th>
                <th className="px-4 py-3 font-medium">Correo</th>
                <th className="px-4 py-3 font-medium">Fecha de nacimiento</th>
                <th className="px-4 py-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {students.map((est) => (
                <tr key={est.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">{est.firstName}</td>
                  <td className="px-4 py-3">{est.lastName}</td>
                  <td className="px-4 py-3 text-slate-500">{est.email}</td>
                  <td className="px-4 py-3 text-slate-500">{est.birthDate}</td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" className="mr-3" onClick={() => handleEditar(est)}>Editar</Button>
                    <Button variant="ghost" className="!text-red-500" onClick={() => handleEliminarClick(est)}>Eliminar</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!cargando && students.length === 0 && <p className="text-center text-slate-400 py-6 text-sm">No se encontraron estudiantes.</p>}
          {cargando && <p className="text-center text-slate-400 py-6 text-sm">Cargando...</p>}
        </div>
      </main>
      <StudentFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialData={editingStudent} saving={saving} />
      <ConfirmDialog isOpen={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} onConfirm={handleConfirmDelete} confirming={deleting}
        title="Eliminar estudiante" message={deleteTarget ? `¿Seguro que quieres eliminar a ${deleteTarget.firstName} ${deleteTarget.lastName}? Esta acción no se puede deshacer.` : ''} />
    </div>
  )
}

export default Students