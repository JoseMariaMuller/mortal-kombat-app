// db.js
import mysql from 'mysql2/promise';
import 'dotenv/config'; // Asegura que dotenv cargue las variables

// Configuración de la conexión a la base de datos usando variables de entorno
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Función de prueba para verificar la conexión
async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log("✅ Conexión a la base de datos MySQL exitosa.");
        connection.release(); // Libera la conexión
    } catch (error) {
        console.error("❌ Error al conectar a la base de datos:", error.message);
    }
}

testConnection(); // Ejecuta la prueba al iniciar

export default pool;