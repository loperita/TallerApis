async function buscarPokemon() {
            // Limpiamos espacios y pasamos a minúsculas porque la API es estricta con eso
            const nombre = document.getElementById('nombre-pokemon').value.toLowerCase().trim();
            const pantalla = document.getElementById('pantalla-pokemon');

            if(!nombre) {
                pantalla.innerHTML = "<p>Escribe un nombre o número.</p>";
                return;
            }

            // Mensaje de carga
            pantalla.innerHTML = "<p>Buscando en la base de datos...</p>";

            try {
                // Hacemos la petición a PokeApi
                const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
                
                // Si la respuesta no es exitosa (ej. 404), lanzamos error
                if(!respuesta.ok) throw new Error("Pokémon no encontrado");

                // Convertimos la respuesta a JSON
                const datos = await respuesta.json();
                
                // Extraemos las habilidades usando un ciclo clásico
                let listaHabilidades = '';
                for(let i = 0; i < datos.abilities.length; i++) {
                    listaHabilidades += datos.abilities[i].ability.name;
                    // Agregar una coma si no es la última habilidad
                    if(i < datos.abilities.length - 1) {
                        listaHabilidades += ', ';
                    }
                }

                // Inyectamos el HTML con los datos dentro de la pantalla
                pantalla.innerHTML = `
                    <h3 class="info-texto" style="color: #ffcc00;">${datos.name} N.º ${datos.id}</h3>
                    <img src="${datos.sprites.front_default}" alt="${datos.name}">
                    <p class="info-texto"><strong>Habilidad:</strong> ${listaHabilidades}</p>
                    <p class="info-texto"><strong>Peso:</strong> ${datos.weight / 10} kg</p>
                `;
            } catch (error) {
                // Si hay un error, mostramos este mensaje en la pantalla
                pantalla.innerHTML = '<p style="color:#ff6666;">Error: Pokémon no existe.</p>';
            }
        }