import React, { useState } from "react";
import TestController from "./modules/test/test.controller";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  

  return (
    <>


      <nav className="w-full bg-blue-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
          {/* Encabezado / Logo */}
          <div className="text-2xl font-bold">Mi Almacén</div>

          {/* Botón de menú (visible solo en móvil) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Opciones de navegación */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-gray-200">
              Inicio
            </a>
            <a href="#" className="hover:text-gray-200">
              Productos
            </a>
            <a href="#" className="hover:text-gray-200">
              Entradas
            </a>
            <a href="#" className="hover:text-gray-200">
              Salidas
            </a>
          </div>
        </div>

        {/* Menú colapsable en móvil */}
        {isOpen && (
          <div className="md:hidden bg-blue-700 px-4 pb-4 space-y-2">
            <a href="#" className="block hover:text-gray-200">
              Inicio
            </a>
            <a href="#" className="block hover:text-gray-200">
              Productos
            </a>
            <a href="#" className="block hover:text-gray-200">
              Entradas
            </a>
            <a href="#" className="block hover:text-gray-200">
              Salidas
            </a>
          </div>
        )}
      </nav>

      <div className="p-10">
        <h2 className="text-2xl font-semibold">
          Inicio
        </h2>
        <hr className="pb-2 pt-2"/>
        <button onClick={() => TestController.callToApi()} className="px-2 py-1 text-white rounded-lg bg-green-700">Llamar a mi API</button>

      </div>
    </>
  );
}

export default App;
