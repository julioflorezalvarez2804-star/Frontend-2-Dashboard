import { useEffect, useState } from 'react'
import Modal from './Modal'
import Input from './Input'
import Select from './Select'
import Button from './Button'
import { getStudents } from '../services/studentService'
import { getCourses } from '../services/courseService'

const emptyForm = { Student_Id: '', Course_id: '', enrollment_date: '', status: 'ACTIVE' }

const statusOptions = [
  { value: 'ACTIVE', label: 'Activa' },
  { value: 'CANCELLED', label: 'Cancelada' },
  { value: 'COMPLETED', label: 'Completada' },
]

function EnrollmentFormModal({ isOpen, onClose, onSubmit, initialData, saving }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [students, setStudents] = useState([])
  const [courses, setCourses] = useState([])
  const isEditing = Boolean(initialData)

  useEffect(() => {
    if (isOpen) {
      getStudents().then(setStudents).catch(() => setStudents([]))
      getCourses().then(setCourses).catch(() => setCourses([]))
      setForm(
        initialData
          ? {
              Student_Id: initialData.Student?.Student_Id ?? '',
              Course_id: initialData.Course?.Course_id ?? '',
              enrollment_date: initialData.enrollment_date ?? '',
              status: initialData.status ?? 'ACTIVE',
            }
          : emptyForm
      )
      setErrors({})
    }
  }, [isOpen, initialData])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const newErrors = {}
    if (!form.Student_Id) newErrors.Student_Id = 'Selecciona un estudiante'
    if (!form.Course_id) newErrors.Course_id = 'Selecciona un curso'
    if (!form.enrollment_date) newErrors.enrollment_date = 'La fecha es obligatoria'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSubmit(form)
  }

  const studentOptions = students.map((s) => ({ value: s.Student_Id, label: `${s.first_Name} ${s.last_Name}` }))
  const courseOptions = courses.map((c) => ({ value: c.Course_id, label: `${c.Name} (${c.Code})` }))

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Editar matrícula' : 'Nueva matrícula'}>
      <form onSubmit={handleSubmit}>
        <Select label="Estudiante" name="Student_Id" value={form.Student_Id} onChange={handleChange} options={studentOptions} required error={errors.Student_Id} />
        <Select label="Curso" name="Course_id" value={form.Course_id} onChange={handleChange} options={courseOptions} required error={errors.Course_id} />
        <Input label="Fecha de matrícula" type="date" name="enrollment_date" value={form.enrollment_date} onChange={handleChange} required error={errors.enrollment_date} />
        <Select label="Estado" name="status" value={form.status} onChange={handleChange} options={statusOptions} />
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={onClose} disabled={saving}>Cancelar</Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear matrícula'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default EnrollmentFormModal