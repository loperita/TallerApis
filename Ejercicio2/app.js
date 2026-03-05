async function buscarClima() {
    const ciudad = document.getElementById('ciudad').value.trim();
    // ¡IMPORTANTE! Reemplaza el texto de abajo con tu clave real
    const apiKey = '94fb6b08dad28eba82dc395ea1583e71'; 
    const contenedor = document.getElementById('resultado-clima');

    if(!ciudad) {
        contenedor.innerHTML = '<p class="error-msg">Por favor, escribe el nombre de una ciudad.</p>';
        return;
    }

    // Mensaje mientras carga
    contenedor.innerHTML = '<p style="color: #666; margin-top: 20px;">Consultando el clima...</p>';

    try {
        // Hacemos el fetch a la API. 
        // Añadí "&lang=es" al final de la URL para que la descripción del clima salga en español.
        const respuesta = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`);
        
        if(!respuesta.ok) throw new Error("Ciudad no encontrada");

        const datos = await respuesta.json();
        
        // Construimos la URL de la imagen del ícono que nos da OpenWeatherMap
        const iconoUrl = `https://openweathermap.org/img/wn/${datos.weather[0].icon}@4x.png`;
        
        // Extraemos la temperatura redondeada para que se vea más limpia
        const temperatura = Math.round(datos.main.temp);
        
        // Actualizamos el HTML con los datos obtenidos
        contenedor.innerHTML = `
            <img src="${iconoUrl}" alt="Ícono del clima" style="display: block;">
            <div class="temp">${temperatura}°C</div>
            <div class="city">${datos.name}, ${datos.sys.country}</div>
            <div class="description">${datos.weather[0].description}</div>
        `;
    } catch (error) {
        contenedor.innerHTML = `
            <img src="https://cdn-icons-png.flaticon.com/512/420/420168.png" style="display: block; width: 80px; opacity: 0.5; margin-top: 20px;">
            <p class="error-msg">¡Ups! No encontramos esa ciudad.</p>
        `;
    }
}