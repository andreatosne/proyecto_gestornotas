document.addEventListener('DOMContentLoaded', async () => {
    const contenedor = document.getElementById('contenedor-grupos');
    const idDocente = 1; 

    if (!contenedor) return; 

    try {
        const response = await fetch(`http://localhost:3000/grupos/${idDocente}`);
        
    
        if (!response.ok) throw new Error("No se pudo obtener la información del servidor");

        const grupos = await response.json();
        console.log("Datos recibidos:", grupos);

        contenedor.innerHTML = ''; 

        if (grupos.length === 0) {
            contenedor.innerHTML = '<p class="text-center">No tienes grupos asignados.</p>';
            return;
        }

        grupos.forEach(grupo => {
            contenedor.innerHTML += `
                <div class="col-md-4 mb-4">
                    <div class="card h-100 shadow-sm" style="background-color: #DDE6ED; border: none;">
                        <div class="card-header text-white text-center py-3" style="background-color: #1B365D; border: none;">
                            <h5 class="mb-0">${grupo.nombre_grupo} - ${grupo.materia}</h5>
                        </div>
                        <div class="card-body text-center d-flex flex-column justify-content-center">
                            <p class="card-text">${grupo.cantidad_estudiantes} estudiantes inscritos</p>
                            <button class="btn btn-primary mx-auto mt-3" style="background-color: #1B365D; border: none; width: 80%;">
                                Ver listado
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error("Error al cargar grupos:", error);
        contenedor.innerHTML = `<p class="text-center text-danger">Error al conectar con el servidor.</p>`;
    }
});