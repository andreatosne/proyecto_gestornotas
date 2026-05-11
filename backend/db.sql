-- 1. Tabla de Roles
CREATE TABLE roles (
    id_rol INT PRIMARY KEY AUTO_INCREMENT, -- Cambiado a INT
    nombre_rol VARCHAR(30) NOT NULL
);

-- 2. Tabla de Grado
CREATE TABLE Grado (
    id_grado INT PRIMARY KEY AUTO_INCREMENT, -- Cambiado a INT
    Grado VARCHAR(100) NOT NULL
);

-- 3. Tabla de Asignaturas
CREATE TABLE Asignaturas (
    id_asignatura INT PRIMARY KEY AUTO_INCREMENT, -- Cambiado a INT
    nombre_asignatura VARCHAR(30) NOT NULL,
    periodo INT NOT NULL,
    id_grado INT, -- Debe ser INT para conectar con Grado
    CONSTRAINT fk_asignatura_grado 
        FOREIGN KEY (id_grado) REFERENCES Grado(id_grado)
);

-- 4. Tabla de Usuarios
CREATE TABLE Usuarios (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT, -- Cambiado a INT
    nombre_usuario VARCHAR(100) NOT NULL,
    correo_usuario VARCHAR(100) NOT NULL,
    direccion VARCHAR(100) NOT NULL,
    telefono BIGINT NOT NULL, -- Uso BIGINT por si los números son largos
    contraseña_usuario VARCHAR(100) NOT NULL,
    id_rol_usuario INT NOT NULL, -- Debe ser INT para conectar con roles
    CONSTRAINT fk_usuario_rol 
        FOREIGN KEY (id_rol_usuario) REFERENCES roles(id_rol)
);

--  Tabla de Notas
CREATE TABLE notas (
    id_nota INT PRIMARY KEY AUTO_INCREMENT,
    calificacion_nota FLOAT NOT NULL,
    fecha DATE NOT NULL,
    id_usuario INT NOT NULL, 
    id_asignatura INT NOT NULL, 
    
    CONSTRAINT fk_nota_usuario 
        FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
        
    CONSTRAINT fk_nota_asignatura 
        FOREIGN KEY (id_asignatura) REFERENCES Asignaturas(id_asignatura)
);
INSERT INTO roles (nombre_rol) VALUES ('Profesor'), ('Estudiante');
INSERT INTO Grado (Grado) VALUES ('Ingeniería de Sistemas - 4to Semestre');


INSERT INTO Asignaturas (nombre_asignatura, periodo, id_grado) 
VALUES ('Ecuaciones Diferenciales', 1, 1), ('Bases de Datos I', 1, 1);


INSERT INTO Usuarios (nombre_usuario, correo_usuario, direccion, telefono, contraseña_usuario, id_rol_usuario) 
VALUES 
('Ing. Newton', 'newton@u.edu.co', 'Av. Ciencias 123', 3001234567, 'profe123', 1),
('Estudiante Ejemplo', 'alumno@u.edu.co', 'Calle Falsa 123', 3110001122, 'clave456', 2);