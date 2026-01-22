import React from 'react';

const PatientFormLightBlue = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 to-blue-50 p-6">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-500 mb-2">
            Registro de Paciente
          </h1>
          <p className="text-gray-600">
            Complete sus datos para acceder al portal médico
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* DNI Field */}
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
              placeholder="Ej: 12345678"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
            />
          </div>

          {/* Nombre Field */}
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
              placeholder="Ej: Juan"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
            />
          </div>

          {/* Apellido Field */}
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
              placeholder="Ej: Pérez"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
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
              placeholder="ejemplo@correo.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition duration-200"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
          >
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
};

export default PatientFormLightBlue;