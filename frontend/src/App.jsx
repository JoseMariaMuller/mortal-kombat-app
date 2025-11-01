import React, { useState, useEffect } from 'react';
import SeleccionPersonaje from './components/SeleccionPersonaje';
import ArenaCombate from './components/ArenaCombate';

// URL del backend
const API_URL = import.meta.env.VITE_API_URL;


function App() {
    const [personajeSeleccionado, setPersonajeSeleccionado] = useState(null);
    const [personajesDisponibles, setPersonajesDisponibles] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [errorCarga, setErrorCarga] = useState(null);
    const [mostrarApp, setMostrarApp] = useState(false); // Para animación de fade

    useEffect(() => {
        const fetchPersonajes = async () => {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error(`Error HTTP: ${response.status}. ¿El backend está en http://localhost:3001?`);
                }
                const data = await response.json();
                setPersonajesDisponibles(data);
                setErrorCarga(null);
            } catch (error) {
                console.error("Error al cargar personajes para la aplicación:", error);
                setErrorCarga(`Fallo de Conexión: ${error.message}`);
            } finally {
                // forzamos un delay mínimo de 1.5 seg
                setTimeout(() => {
                    setCargando(false);
                    setMostrarApp(true);
                }, 1500);
            }
        };
        fetchPersonajes();
    }, []);

    const manejarSeleccion = (personaje) => {
        setPersonajeSeleccionado(personaje);
    };

    const alFinalizarCombate = () => {
        setPersonajeSeleccionado(null);
    };

    if (cargando) {
        return (
            <div className="min-h-screen bg-gray-900 text-white flex flex-col justify-center items-center">
                <img
                    src="/images/mklogo.png"
                    alt="Logo Mortal Kombat"
                    className="w-64 mb-6 animate-spin-slow object-contain"
                    style={{ aspectRatio: "1 / 1" }}
                />
                <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 animate-pulse tracking-widest seleccion">
                    Cargando API de MK...
                </h1>
            </div>
        );
    }

    if (errorCarga) {
        return (
            <div className="min-h-screen bg-gray-900 text-white p-8 flex flex-col justify-center items-center">
                <h1 className="text-4xl font-bold text-red-600 mb-4">¡ERROR FATAL!</h1>
                <p className="text-xl text-yellow-400 text-center border-2 border-red-500 p-4 bg-gray-800 rounded-lg shadow-lg">
                    {errorCarga}
                </p>
            </div>
        );
    }

    return (
        <div
            className={`min-h-screen bg-gray-900 text-white p-8 transition-opacity duration-700 ${
                mostrarApp ? 'opacity-100' : 'opacity-0'
            }`}
        >
            <header className="text-center mb-10 flex flex-col items-center gap-4">
                <img
                    src="/images/mklogo.png"
                    alt="Mortal Kombat Logo"
                    className="w-60 sm:w-60 md:w-64 lg:w-80 xl:w-90 mx-auto my-4"
                />
            </header>

            <main>
                {personajeSeleccionado ? (
                    <ArenaCombate
                        personajeJugador={personajeSeleccionado}
                        personajesDisponibles={personajesDisponibles}
                        alFinalizarCombate={alFinalizarCombate}
                    />
                ) : (
                    <SeleccionPersonaje
                        personajes={personajesDisponibles}
                        onSeleccionar={manejarSeleccion}
                    />
                )}
            </main>
        </div>
    );
}

export default App;
