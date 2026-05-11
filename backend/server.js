const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Configuración de la conexión a phpMyAdmin
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'db'
});

db.connect(err => {
    if (err) {
        console.error('Error conectando a la DB:', err);
        return;
    }
    console.log('Conectado a la base de datos MySQL');
});

// Ruta para el Login
app.post('/login', (req, res) => {
    const { correo, password } = req.body;
    
    // Consultamos el usuario y su rol
    const query = 'SELECT id_rol_usuario FROM Usuarios WHERE correo_usuario = ? AND contraseña_usuario = ?';
    
    db.query(query, [correo, password], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        
        if (result.length > 0) {
            // Si lo encuentra, enviamos el rol (1=Profe, 2=Estudiante)
            res.json({ success: true, id_rol: result[0].id_rol_usuario });
        } else {
            res.json({ success: false, message: 'Credenciales incorrectas' });
        }
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});