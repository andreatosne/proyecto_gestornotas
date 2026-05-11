const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const sql = `
    SELECT e.nombre_estudiante, n.valor_nota 
    FROM estudiantes e
    JOIN notas n ON e.id_estudiante = n.id_estudiante
    WHERE e.id_grupo = 1
`;
const app = express();
app.use(cors());
app.use(express.json());

// 1. Configuración de la conexión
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

// 2. Ruta para el LOGIN
app.post('/login', (req, res) => {
    const { correo, password } = req.body;
    const query = 'SELECT id_rol_usuario FROM Usuarios WHERE correo_usuario = ? AND contraseña_usuario = ?';
    
    db.query(query, [correo, password], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        
        if (result.length > 0) {
            res.json({ success: true, id_rol: result[0].id_rol_usuario });
        } else {
            res.json({ success: false, message: 'Credenciales incorrectas' });
        }
    });
});


app.get('/grupos/:idDocente', (req, res) => {
    const idDocente = req.params.idDocente;
    const query = 'SELECT * FROM grupos WHERE id_docente = ?';
    
    db.query(query, [idDocente], (err, results) => {
        if (err) {
            console.error("Error en query grupos:", err);
            return res.status(500).send(err);
        }
        res.json(results);
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});