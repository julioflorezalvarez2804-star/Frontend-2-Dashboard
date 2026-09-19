import { useState } from 'react';

function NewStudentForms() {
  // Declaración del estado para el formulario
  const [formData, setFormData] = useState({
    first_name: ''
  });

  // Función para manejar los cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  return (
    <div>
      <h2>Estudiantes</h2>
      <form>
        <label htmlFor="first_name">Nombre:</label>
        <input 
          type="text" 
          name="first_name" 
          placeholder="Nombre" 
          value={formData.first_name} 
          onChange={handleChange} 
          className="w-full border rounded-lg p-3" 
          required 
        />
      </form>
    </div>
  );
}

export default NewStudentForms; 