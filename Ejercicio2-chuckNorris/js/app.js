document.addEventListener("DOMContentLoaded", () => {

  // ===============================
  // Elementos del DOM
  // ===============================
  const resultado = document.getElementById("resultado");
  const btnRandom = document.getElementById("btnRandom");
  const listaCategorias = document.getElementById("listaCategorias");
  const btnBuscar = document.getElementById("btnBuscar");
  const chuckImg = document.getElementById("chuckImg");

  // ===============================
  // Eventos
  // ===============================
  btnRandom.addEventListener("click", obtenerChisteAleatorio);
  btnBuscar.addEventListener("click", buscarChiste);

  // ===============================
  // Funciones
  // ===============================

  function mostrarChuck() {
    chuckImg.style.display = "block";
  }

  // Chiste aleatorio
  function obtenerChisteAleatorio() {
    fetch("https://api.chucknorris.io/jokes/random")
      .then(respuesta => respuesta.json())
      .then(datos => {
        mostrarChuck();
        resultado.innerHTML = `
          <p><strong>😂 Chuck dice:</strong></p>
          <p><strong>Chiste:</strong> ${datos.value}</p>
          <p><strong>Última actualización:</strong> ${new Date(datos.updated_at).toLocaleString("es-ES")}</p>
          <p><strong>Categoría:</strong> ${datos.categories[0] || "Sin categoría"}</p>
        `;
      })
      .catch(error => {
        resultado.innerHTML = `<p>Error al cargar chiste: ${error}</p>`;
      });
  }

  // Categorías
  fetch("https://api.chucknorris.io/jokes/categories")
    .then(respuesta => respuesta.json())
    .then(categorias => {
      categorias.forEach(categoria => {
        const li = document.createElement("li");
        li.textContent = categoria;
        li.style.cursor = "pointer";

        li.addEventListener("click", () => {
          obtenerChistePorCategoria(categoria);
        });

        listaCategorias.appendChild(li);
      });
    })
    .catch(error => {
      listaCategorias.innerHTML = `<li>Error cargando categorías</li>`;
    });

  // Chiste por categoría
  function obtenerChistePorCategoria(categoria) {
    fetch(`https://api.chucknorris.io/jokes/random?category=${categoria}`)
      .then(respuesta => respuesta.json())
      .then(datos => {
        mostrarChuck();
        resultado.innerHTML = `
          <p><strong>😂 Chuck dice:</strong></p>
          <p><strong>Chiste:</strong> ${datos.value}</p>
          <p><strong>Última actualización:</strong> ${new Date(datos.updated_at).toLocaleString("es-ES")}</p>
          <p><strong>Categoría:</strong> ${categoria}</p>
        `;
      })
      .catch(error => {
        resultado.innerHTML = `<p>Error al cargar chiste: ${error}</p>`;
      });
  }

  // Búsqueda por texto
  function buscarChiste() {
    const texto = document.getElementById("textoBusqueda").value;

    if (texto.trim() === "") {
      resultado.innerHTML = "<p>Introduce un texto para buscar.</p>";
      return;
    }

    fetch(`https://api.chucknorris.io/jokes/search?query=${texto}`)
      .then(respuesta => respuesta.json())
      .then(datos => {
        if (datos.result.length > 0) {
          const chiste = datos.result[0];
          mostrarChuck();
          resultado.innerHTML = `
            <p><strong>😂 Chuck dice:</strong></p>
            <p><strong>Chiste:</strong> ${chiste.value}</p>
            <p><strong>Última actualización:</strong> ${new Date(chiste.updated_at).toLocaleString("es-ES")}</p>
            <p><strong>Búsqueda:</strong> "${texto}"</p>
          `;
        } else {
          resultado.innerHTML = "<p>No se encontraron chistes.</p>";
        }
      })
      .catch(error => {
        resultado.innerHTML = `<p>Error en la búsqueda: ${error}</p>`;
      });
  }
});
