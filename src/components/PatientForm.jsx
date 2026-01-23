import React, { useState } from 'react';

const PatientFormLightBlue = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    dni: '',
    nombre: '',
    apellido: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!formData.dni || !formData.nombre || !formData.apellido || !formData.email) {
      alert('Por favor complete todos los campos');
      return;
    }

    // Validar que DNI sea solo números
    if (!/^\d+$/.test(formData.dni)) {
      alert('La cédula debe contener solo números');
      return;
    }

    // Validar que nombre y apellido sean solo letras, el poco de garabatos son lo que esta permitido ingresar acentos y ñ
    if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/.test(formData.nombre)) { 
      alert('El nombre debe contener solo letras');
      return;
    }

    if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/.test(formData.apellido)) {
      alert('El apellido debe contener solo letras');
      return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Por favor ingrese un email válido');
      return;
    }

    // Si todas las validaciones pasan, llamar a onLogin
    onLogin({
      dni: formData.dni,
      nombre: formData.nombre,
      apellido: formData.apellido,
      email: formData.email,
      nombreCompleto: `${formData.nombre} ${formData.apellido}`
    });
  };

  return (
    /* Contenedor */
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-300 to-gray-50 p-6">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Registro de Paciente
          </h1>
          <p className="text-gray-600">
            Complete sus datos para acceder al portal médico
          </p>
        </div>

        {/* Formulario de ingreso */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ingresa cedula */}
          <div>
            <label 
              htmlFor="dni" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Cedula de identidad
            </label>
            <input
              type="text"
              id="dni"
              name="dni"
              value={formData.dni}
              onChange={handleChange}
              placeholder="Ej: 12345678"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
              required
            />
          </div>

          {/* ingresas el nombre */}
          <div>
            <label 
              htmlFor="nombre" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Nombre
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej: Juan"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
              required
            />
          </div>

          {/* ingresas el apellido */}
          <div>
            <label 
              htmlFor="apellido" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Apellido
            </label>
            <input
              type="text"
              id="apellido"
              name="apellido"
              value={formData.apellido}
              onChange={handleChange}
              placeholder="Ej: Pérez"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
              required
            />
          </div>

          {/* Email Field */}
          <div>
            <label 
              htmlFor="email" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ejemplo@correo.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
          >
            Registrarse y Acceder
          </button>
        </form>
      </div>
    </div>
  );
};

export default PatientFormLightBlue;