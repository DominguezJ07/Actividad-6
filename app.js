
const express = require('express');
const mysql = require('mysql2/promise');
const app = express();

// Conectar a MySQL
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'Productos'
});

// Ruta principal - muestra productos
app.get('/', async (req, res) => {
    try {
        const [productos] = await db.execute('SELECT * FROM productos');
        res.json(productos);
    } catch (error) {
        res.json({ error: error.message });
    }
});

// Ruta para obtener productos también
app.get('/productos', async (req, res) => {
    try {
        const [productos] = await db.execute('SELECT * FROM productos');
        res.json(productos);
    } catch (error) {
        res.json({ error: error.message });
    }
});

// Iniciar servidor
app.listen(3000, () => console.log('Servidor en http://localhost:3000'));