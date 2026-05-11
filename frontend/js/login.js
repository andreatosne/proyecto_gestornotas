document.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const correo = document.getElementById('exampleInputEmail1').value;
    const password = document.getElementById('exampleInputPassword1').value;

    try {
        const response = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ correo, password })
        });

        const data = await response.json();

        if (data.success) {
            // Según tu DB: 1 es Profe, 2 es Estudiante
            if (data.id_rol == 1) {
                alert("Bienvenido Profesor");
                window.location.href = './docente/inicio_docente.html';
            } else {
                alert("Bienvenido Estudiante");
                window.location.href = './inicio.html';
            }
        } else {
            alert("Usuario o contraseña incorrectos");
        }
    } catch (error) {
        console.error("Error al conectar con el servidor:", error);
        alert("El servidor de backend no está respondiendo.");
    }
});