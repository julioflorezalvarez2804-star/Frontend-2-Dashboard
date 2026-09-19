import { useEffect, useState } from 'react'
import Modal from './Modal'
import Input from './Input'
import Select from './Select'
import Button from './Button'
import { getStudents } from '../services/studentService'
import { getCourses } from '../services/courseService'

const emptyForm = { studentId: '', courseId: '', enrollmentDate: '' }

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
              studentId: initialData.studentId ?? '',
              courseId: initialData.courseId ?? '',
              enrollmentDate: initialData.enrollmentDate ?? '',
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
    if (!form.studentId) newErrors.studentId = 'Selecciona un estudiante'
    if (!form.courseId) newErrors.courseId = 'Selecciona un curso'
    if (!form.enrollmentDate) newErrors.enrollmentDate = 'La fecha es obligatoria'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      studentId: Number(form.studentId),
      courseId: Number(form.courseId),
      enrollmentDate: form.enrollmentDate,
    })
  }

  const studentOptions = students.map((s) => ({ value: s.id, label: `${s.firstName} ${s.lastName}` }))
  const courseOptions = courses.map((c) => ({ value: c.id, label: `${c.name} (${c.code})` }))

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Editar matrícula' : 'Nueva matrícula'}>
      <form onSubmit={handleSubmit}>
        <Select label="Estudiante" name="studentId" value={form.studentId} onChange={handleChange} options={studentOptions} required error={errors.studentId} />
        <Select label="Curso" name="courseId" value={form.courseId} onChange={handleChange} options={courseOptions} required error={errors.courseId} />
        <Input label="Fecha de matrícula" type="date" name="enrollmentDate" value={form.enrollmentDate} onChange={handleChange} required error={errors.enrollmentDate} />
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