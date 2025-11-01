// server.js
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import db from './db.js'; // Importa el pool de conexiones

const app = express();
const PORT = process.env.PORT || 3001;

// --- Middleware ---
app.use(cors()); // Permite peticiones del frontend (React)
app.use(express.json()); // Permite a Express leer cuerpos JSON

// --- Servir imágenes estáticas ---
app.use('/images', express.static('images'));

// --- Rutas de Prueba ---
app.get('/', (req, res) => {
    res.send('Servidor de Mortal Kombat API funcionando!');
});

// Ejemplo de ruta que usa la DB (¡la crearás más adelante!)
app.get('/api/personajes/prueba', async (req, res) => {
    try {
        // Ejemplo de una consulta simple
        const [rows] = await db.query('SELECT 1 + 1 AS solution');
        res.json({ mensaje: "Conexión DB OK!", resultado: rows[0].solution });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error en la consulta a la base de datos.' });
    }
});

// --- Ruta Principal de Personajes ---
app.get('/api/personajes', async (req, res) => {
    try {
        // Consulta SQL para seleccionar todos los personajes
        const [rows] = await db.query('SELECT * FROM personajes');

        // Envía la respuesta como JSON
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener personajes:', error);
        res.status(500).json({ error: 'No se pudo obtener la lista de personajes.' });
    }
});

// --- Iniciar Servidor ---
// app.listen(PORT, () => {
//     console.log(`🚀 Servidor Express escuchando en http://localhost:${PORT}`);
// });