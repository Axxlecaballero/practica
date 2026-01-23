import React from 'react';
import proximasCitasIcon from '../assets/proximasCitasIcon.svg';
import Notificacion from '../assets/Notificacion.svg';
import Aprobado from '../assets/Aprobado.svg';

const PatientPortal = ({ userData, onLogout }) => {
  // Si no hay userData, usar valores por defecto
  const user = userData || {
    nombre: 'alejandro',
    apellido: 'caballero',
    email: 'soyjacv@gmail.com',
    dni: '31604801',
    nombreCompleto: 'alejandro caballero'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-300 to-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header principal */}
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Portal del Paciente
              </h1>
              <p className="text-lg text-gray-600">
                Bienvenido/a
              </p>
            </div>
            {/* Botón de logout - agregado */}
            <button
              onClick={onLogout}
              className="bg-blue-400 hover:bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
            >
              Cerrar Sesión
            </button>
          </div>
          <div className="h-px bg-gray-300 my-4"></div>
        </header>

        {/* Saludo personalizado */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">{/* Saludo personalizado, supongo que esta llamando a la funcion */}
            ¡Hola, <span className="text-gray-800">{user.nombreCompleto.toLowerCase()}</span>!
          </h2>
          <p className="text-gray-600">
            Desde aquí puede gestionar sus citas médicas y consultar su información.
          </p>
          <div className="h-px bg-gray-300 my-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Columna izquierda - Datos personales */}
          <div className="space-y-8">
            
            {/* Sección de datos personales */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6 pb-3 border-b border-gray-200">
                Mis Datos Personales
              </h3>
              <p className="text-gray-600 mb-6">
                Información registrada en el sistema
              </p>
              
              <div className="space-y-6">
                {/* Nombre */}
                <div>
                  <div className="text-sm font-semibold text-gray-500 mb-1">
                    Nombre Completo
                  </div>
                  <div className="text-lg font-medium text-gray-800 bg-blue-50 p-3 rounded-lg border border-blue-100">
                    {user.nombreCompleto} {/* Mostrar el nombre completo, llama a la funcion */}
                  </div>
                </div>
                
                {/* Email */}
                <div>
                  <div className="text-sm font-semibold text-gray-500 mb-1">
                    Correo Electrónico
                  </div>
                  <div className="text-lg font-medium text-gray-800 bg-blue-50 p-3 rounded-lg border border-blue-100">
                    {user.email}{/* Mostrar email, llama a la funcion */}
                  </div>
                </div>
                
                {/* DNI */}
                <div>
                  <div className="text-sm font-semibold text-gray-500 mb-2 p-3">
                    DNI
                  </div>
                  <div className="text-lg font-medium text-gray-800 bg-blue-50 p-3 rounded-lg border border-blue-100">
                    {user.dni}{/* Mostrar Cedula, llama a la funcion */}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha - Citas y botones */}
          <div className="space-y-8">
            
            {/* Sección de citas */}
            <div className="bg-gradient-to-b from-blue-400 to-gray-100 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-4">
                ¿Necesita una cita médica?
              </h3>
              <p className="mb-6 opacity-90">
                Agende su consulta de manera rápida y sencilla
              </p>
              <button className="bg-white text-blue-400 hover:bg-blue-50 font-semibold py-3 px-6 rounded-lg transition duration-200">
                Agendar Nueva Cita
              </button>
            </div>

            {/* Botones de acciones */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6 pb-3 border-b border-gray-200">
                Acciones Rápidas
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Botón 1 - Próximas Citas */}
                <button className="bg-blue-100 hover:bg-blue-200 text-blue-700 font-semibold py-4 px-4 rounded-lg transition duration-200 flex flex-col items-center justify-center group">
                  <div className="w-12 h-12 flex items-center justify-center mb-2">
                    <img 
                      src={proximasCitasIcon} 
                      alt="Próximas Citas" 
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <span>Próximas Citas</span>
                </button>
                
                {/* Botón 2 - Citas Completadas */}
                <button className="bg-green-100 hover:bg-green-200 text-green-700 font-semibold py-4 px-4 rounded-lg transition duration-200 flex flex-col items-center justify-center group">
                  <div className="w-12 h-12 flex items-center justify-center mb-2">
                    <img 
                      src={Aprobado} 
                      alt="Citas Completadas" 
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <span>Citas Completadas</span>
                </button>
                
                {/* Botón 3 - Notificaciones */}
                <button className="bg-yellow-100 hover:bg-yellow-200 text-yellow-700 font-semibold py-4 px-4 rounded-lg transition duration-200 flex flex-col items-center justify-center group">
                  <div className="w-12 h-12 flex items-center justify-center mb-2">
                  </div>
                  <img 
                      src={Notificacion} 
                      alt="Citas Completadas" 
                      className="w-10 h-10 object-contain"
                    />
                  <span>Notificaciones</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-gray-300 text-center text-sm text-gray-600">
          <p>
            © 2024 Portal del Paciente. Todos los derechos reservados.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PatientPortal;