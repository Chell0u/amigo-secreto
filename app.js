// Array para almacenar los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const inputAmigo = document.getElementById("amigo");
    const nombre = inputAmigo.value.trim();

    // Si el nombre no está vacío y no se repite, lo agregamos a la lista
    if (nombre && !amigos.includes(nombre)) {
        amigos.push(nombre);
        actualizarListaAmigos();
        inputAmigo.value = ''; // Limpiar el input después de agregar
    } else {
        alert('Por favor, ingresa un nombre válido y asegúrate de que no esté repetido.');
    }
}

// Función para actualizar la lista de amigos en la interfaz
function actualizarListaAmigos() {
    const listaAmigos = document.getElementById("listaAmigos");
    listaAmigos.innerHTML = ''; // Limpiar lista antes de actualizarla

    amigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

// Función para sortear los amigos secretos
function sortearAmigo() {
    if (amigos.length < 2) {
        alert("¡Necesitas al menos dos amigos para sortear!");
        return;
    }

    const amigosSorteados = [...amigos]; // Copiar el array para mantener el original intacto
    const resultados = [];
    
    // Mezclamos el array para asignar los amigos secretos
    while (amigosSorteados.length > 0) {
        const amigo = amigosSorteados.splice(Math.floor(Math.random() * amigosSorteados.length), 1)[0];
        const amigoSecreto = amigosSorteados.length > 0 
            ? amigosSorteados.splice(Math.floor(Math.random() * amigosSorteados.length), 1)[0] 
            : amigosSorteados[0];  // El último se sortea consigo mismo si hay pocos amigos

        resultados.push({ amigo, amigoSecreto });
    }

    mostrarResultados(resultados);
}

// Función para mostrar los resultados del sorteo
function mostrarResultados(resultados) {
    const resultadoLista = document.getElementById("resultado");
    resultadoLista.innerHTML = ''; // Limpiar resultados anteriores

    resultados.forEach(({ amigo, amigoSecreto }) => {
        const li = document.createElement("li");
        li.textContent = `${amigo} → ${amigoSecreto}`;
        resultadoLista.appendChild(li);
    });
}
