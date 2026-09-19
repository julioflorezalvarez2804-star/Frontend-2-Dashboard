import { useEffect, useState } from 'react'
import { getEnrollments, buscarEnrollmentsPorStatus, createEnrollment, updateEnrollment, cancelEnrollment, deleteEnrollment } from '../services/enrollmentService'
import Button from '../components/Button'
import EnrollmentFormModal from '../components/EnrollmentFormModal'
import ConfirmDialog from '../components/ConfirmDialog'

function Enrollments() {
  const [enrollments, setEnrollments] = useState([])
  const [cargando, setCargando] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingEnrollment, setEditingEnrollment] = useState(null)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function recargar() {
    setCargando(true)
    try {
      const data = busqueda.trim() === '' ? await getEnrollments() : await buscarEnrollmentsPorStatus(busqueda)
      setEnrollments(data)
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

  function handleNuevo() { setEditingEnrollment(null); setModalOpen(true) }
  function handleEditar(enrollment) { setEditingEnrollment(enrollment); setModalOpen(true) }

  async function handleSubmit(formData) {
    setSaving(true); setErrorMsg('')
    try {
      if (editingEnrollment) await updateEnrollment(editingEnrollment.id, formData)
      else await createEnrollment(formData)
      setModalOpen(false)
      await recargar()
    } catch (err) {
      setErrorMsg(err.response?.data?.message ?? err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleCancelar(enrollment) {
    setErrorMsg('')
    try {
      await cancelEnrollment(enrollment.id)
      await recargar()
    } catch (err) {
      setErrorMsg(err.response?.data?.message ?? err.message)
    }
  }

  function handleEliminarClick(enrollment) { setDeleteTarget(enrollment) }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    setDeleting(true); setErrorMsg('')
    try {
      await deleteEnrollment(deleteTarget.id)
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
          <h1 className="text-2xl font-bold text-slate-800">Matrículas</h1>
          <p className="text-slate-500 text-sm">Inscripciones registradas</p>
        </div>
        <Button onClick={handleNuevo}>Nueva Matrícula</Button>
      </header>
      <main>
        <input type="text" placeholder="Buscar por estado (ej: ACTIVE)..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-2 mb-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        {errorMsg && <p className="text-sm text-red-500 mb-4">{errorMsg}</p>}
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
                  <td className="px-4 py-3">{e.student ? `${e.student.firstName} ${e.student.lastName}` : '—'}</td>
                  <td className="px-4 py-3 text-slate-500">{e.course ? `${e.course.name} (${e.course.code})` : '—'}</td>
                  <td className="px-4 py-3 text-slate-500">{e.enrollmentDate}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${e.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{e.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" className="mr-3" onClick={() => handleEditar(e)}>Editar</Button>
                    {e.status === 'ACTIVE' && (
                      <Button variant="ghost" className="mr-3 !text-amber-600" onClick={() => handleCancelar(e)}>Cancelar</Button>
                    )}
                    <Button variant="ghost" className="!text-red-500" onClick={() => handleEliminarClick(e)}>Eliminar</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!cargando && enrollments.length === 0 && <p className="text-center text-slate-400 py-6 text-sm">No se encontraron inscripciones.</p>}
          {cargando && <p className="text-center text-slate-400 py-6 text-sm">Cargando...</p>}
        </div>
      </main>
      <EnrollmentFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialData={editingEnrollment} saving={saving} />
      <ConfirmDialog isOpen={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} onConfirm={handleConfirmDelete} confirming={deleting}
        title="Eliminar matrícula" message="¿Seguro que quieres eliminar esta matrícula? Esta acción no se puede deshacer." />
    </div>
  )
}

export default Enrollments