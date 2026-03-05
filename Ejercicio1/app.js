const galeria = document.getElementById("galeria");

async function cargarFotos() {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/photos");
        
        // Verificamos si la respuesta es correcta
        if(!respuesta.ok) throw new Error("Error en la petición");

        const fotos = await respuesta.json();

        // Use slice(0, 12) para que queden filas exactas de 3 (Bootstrap col-md-4)
        fotos.slice(0, 12).forEach(foto => {
    galeria.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="card h-100 shadow-sm">
                <img src="https://picsum.photos/id/${foto.id}/600/600" class="card-img-top" alt="${foto.title}">
                <div class="card-body">
                    <h5 class="card-title text-capitalize">${foto.title.substring(0, 20)}...</h5>
                    <p class="card-text text-muted">ID: ${foto.id}</p>
                </div>
            </div>
        </div>
    `;
        });
    } catch (error) {
        console.error("Error al cargar las fotos:", error);
        galeria.innerHTML = '<p class="text-danger">Hubo un error al cargar la galeria.</p>';
    }
}

cargarFotos();