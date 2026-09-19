import { useEffect, useState } from 'react'
import Modal from './Modal'
import Input from './Input'
import Button from './Button'

const emptyForm = { name: '', code: '', description: '', maxCapacity: '' }

function CourseFormModal({ isOpen, onClose, onSubmit, initialData, saving }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const isEditing = Boolean(initialData)

  useEffect(() => {
    if (isOpen) {
      setForm(
        initialData
          ? {
              name: initialData.name ?? '',
              code: initialData.code ?? '',
              description: initialData.description ?? '',
              maxCapacity: initialData.maxCapacity ?? '',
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
    if (!form.name.trim()) newErrors.name = 'El nombre es obligatorio'
    if (!form.code.trim()) newErrors.code = 'El código es obligatorio'
    if (!form.maxCapacity || Number(form.maxCapacity) <= 0) {
      newErrors.maxCapacity = 'La capacidad debe ser mayor a 0'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSubmit({ ...form, maxCapacity: Number(form.maxCapacity) })
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Editar curso' : 'Nuevo curso'}>
      <form onSubmit={handleSubmit}>
        <Input label="Nombre" name="name" value={form.name} onChange={handleChange} placeholder="Ej: Programación I" required error={errors.name} />
        <Input label="Código" name="code" value={form.code} onChange={handleChange} placeholder="Ej: PROG-101" required error={errors.code} />
        <Input label="Descripción" name="description" value={form.description} onChange={handleChange} placeholder="Breve descripción del curso" />
        <Input label="Capacidad máxima" type="number" name="maxCapacity" value={form.maxCapacity} onChange={handleChange} placeholder="Ej: 30" required error={errors.maxCapacity} />
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={onClose} disabled={saving}>Cancelar</Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear curso'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default CourseFormModal