import { useEffect, useState } from 'react'
import Modal from './Modal'
import Input from './Input'
import Button from './Button'

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  birthDate: '',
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
              firstName: initialData.firstName ?? '',
              lastName: initialData.lastName ?? '',
              email: initialData.email ?? '',
              birthDate: initialData.birthDate ?? '',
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
    if (!form.firstName.trim()) newErrors.firstName = 'El nombre es obligatorio'
    if (!form.lastName.trim()) newErrors.lastName = 'El apellido es obligatorio'
    if (!form.email.trim()) {
      newErrors.email = 'El correo es obligatorio'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'El correo no es válido'
    }
    if (!form.birthDate) newErrors.birthDate = 'La fecha de nacimiento es obligatoria'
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
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="Ej: Ana"
          required
          error={errors.firstName}
        />
        <Input
          label="Apellido"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder="Ej: Gómez"
          required
          error={errors.lastName}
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
          label="Fecha de nacimiento"
          type="date"
          name="birthDate"
          value={form.birthDate}
          onChange={handleChange}
          required
          error={errors.birthDate}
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