import { useEffect, useState } from 'react'
import Modal from './Modal'
import Input from './Input'
import Button from './Button'

const emptyForm = {
  first_Name: '',
  last_Name: '',
  email: '',
  phone_number: '',
}

function StudentFormModal({ isOpen, onClose, onSubmit, initialData, saving }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const isEditing = Boolean(initialData)

  useEffect(() => {
    if (isOpen) {
      setForm(
        initialData
          ? {
              first_Name: initialData.first_Name ?? '',
              last_Name: initialData.last_Name ?? '',
              email: initialData.email ?? '',
              phone_number: initialData.phone_number ?? '',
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
    if (!form.first_Name.trim()) newErrors.first_Name = 'El nombre es obligatorio'
    if (!form.last_Name.trim()) newErrors.last_Name = 'El apellido es obligatorio'
    if (!form.email.trim()) {
      newErrors.email = 'El correo es obligatorio'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'El correo no es válido'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSubmit(form)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Editar estudiante' : 'Nuevo estudiante'}
    >
      <form onSubmit={handleSubmit}>
        <Input
          label="Nombre"
          name="first_Name"
          value={form.first_Name}
          onChange={handleChange}
          placeholder="Ej: Ana"
          required
          error={errors.first_Name}
        />
        <Input
          label="Apellido"
          name="last_Name"
          value={form.last_Name}
          onChange={handleChange}
          placeholder="Ej: Gómez"
          required
          error={errors.last_Name}
        />
        <Input
          label="Correo"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Ej: ana@correo.com"
          required
          error={errors.email}
        />
        <Input
          label="Teléfono"
          name="phone_number"
          value={form.phone_number}
          onChange={handleChange}
          placeholder="Ej: 3001234567"
        />

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear estudiante'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default StudentFormModal
