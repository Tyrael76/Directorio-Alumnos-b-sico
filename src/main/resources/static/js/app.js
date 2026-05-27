function activarModulo(idModuloDeseado) {
  let formularios = document.querySelectorAll(".modulo");
  formularios.forEach((form) => form.classList.add("oculto"));
  document.getElementById(idModuloDeseado).classList.remove("oculto");
}

function alternarTabla() {
  document.getElementById("contenedor-tabla").classList.toggle("oculto");
}
function cerrarModulos() {
  let formularios = document.querySelectorAll(".panel-formularios");
  formularios.forEach((form) => form.classList.add("oculto"));
}

async function mostrarTodo() {
  try {
    const respuesta = await fetch("http://localhost:8081/api/alumnos");
    if (!respuesta.ok) {
      throw new Error(`HTTP error! status: ${respuesta.status}`);
    }
    const alumnos = await respuesta.json();
    const cuerpoTabla = document.getElementById("tabla-alumnos");
    cuerpoTabla.innerHTML = "";
    if (alumnos.length === 0) {
      cuerpoTabla.innerHTML =
        '<tr><td colspan="3">No hay alumnos registrados</td></tr>';
    } else {
      alumnos.forEach((alumno) => {
        const fila = `<td>${alumno.idAlumno}</td><td>${alumno.nombre}</td><td>${alumno.matricula}</td></tr>`;
        cuerpoTabla.innerHTML += fila;
      });
    }
  } catch (error) {
    console.error("Error al cargar alumnos:", error);
    document.getElementById("tabla-alumnos").innerHTML =
      '<tr><td colspan="3">Error al cargar datos</td></tr>';
  }
}

mostrarTodo();

async function insertarAlumno() {
  const nuevoAlumno = {
    nombre: document.getElementById("ins-nombre").value,
    paterno: document.getElementById("ins-paterno").value,
    materno: document.getElementById("ins-materno").value,
    email: document.getElementById("ins-email").value,
    matricula: document.getElementById("ins-matricula").value,
  };
  try {
    const respuesta = await fetch("http://localhost:8081/api/alumnos", {
      method: "POST", // POST es para crear
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoAlumno),
    });

    if (respuesta.ok) {
      alert("¡Alumno registrado con éxito!");
      // Limpiamos las cajas para el siguiente
      document.getElementById("ins-nombre").value = "";
      document.getElementById("ins-paterno").value = "";
      document.getElementById("ins-materno").value = "";
      document.getElementById("ins-email").value = "";
      document.getElementById("ins-matricula").value = "";
      mostrarTodo(); // 1. Obligamos a la tabla a recargarse con los datos frescos
      activarModulo("modulo-mostrar"); // 2. Te teletransporta visualmente a la tabla
      alert("Error al guardar en el servidor");
    }
  } catch (error) {
    console.error("Error de conexión:", error);
  }
}
async function buscarAlumno() {
  const idBuscado = document.getElementById("busq-id").value;

  if (!idBuscado) {
    alert("¡Ingresa un ID para buscar!");
    return;
  }

  try {
    const respuesta = await fetch(
      "http://localhost:8081/api/alumnos/" + idBuscado,
    );
    const divResultado = document.getElementById("resultado-busqueda");

    if (respuesta.ok) {
      const alumno = await respuesta.json();

      // Dibujamos los datos en el HTML
      divResultado.innerHTML = `
        <div style="padding: 10px; border: 1px solid green;">
          <strong>ID:</strong> ${alumno.idAlumno} <br>
          <strong>Nombre:</strong> ${alumno.nombre} ${alumno.paterno} ${alumno.materno} <br>
          <strong>Email:</strong> ${alumno.email} <br>
          <strong>Matrícula:</strong> ${alumno.matricula}
        </div>
      `;
    } else {
      divResultado.innerHTML = `<span style="color: red;">No se encontró ningún alumno con el ID ${idBuscado}</span>`;
    }
  } catch (error) {
    console.error("Error al buscar:", error);
  }
}
async function cargarAlumno() {
  const idActualizar = document.getElementById("act-id").value;

  if (!idActualizar) {
    alert("Pon el ID del alumno que quieres editar.");
    return;
  }

  try {
    const respuesta = await fetch(
      "http://localhost:8081/api/alumnos/" + idActualizar,
    );

    if (respuesta.ok) {
      const alumno = await respuesta.json();

      // Llenamos las cajitas del formulario de actualizar mágicamente
      document.getElementById("act-nombre").value = alumno.nombre;
      document.getElementById("act-paterno").value = alumno.paterno;
      document.getElementById("act-materno").value = alumno.materno;
      document.getElementById("act-email").value = alumno.email;
      document.getElementById("act-matricula").value = alumno.matricula;

      alert("Datos cargados. Ya puedes modificarlos.");
    } else {
      alert("Ese ID no existe en la base de datos.");
    }
  } catch (error) {
    console.error("Error al cargar:", error);
  }
}
async function actualizarAlumno() {
  // 1. Recolectamos TODO, incluyendo el ID
  const alumnoActualizado = {
    idAlumno: document.getElementById("act-id").value, // <--- EL DATO CLAVE
    nombre: document.getElementById("act-nombre").value,
    paterno: document.getElementById("act-paterno").value,
    materno: document.getElementById("act-materno").value,
    email: document.getElementById("act-email").value,
    matricula: document.getElementById("act-matricula").value,
  };

  if (!alumnoActualizado.idAlumno) {
    alert("El ID es obligatorio para poder actualizar.");
    return;
  }

  try {
    // Reutilizamos la ruta POST, pero ahora el paquete lleva el ID
    const respuesta = await fetch("http://localhost:8081/api/alumnos", {
      method: "POST", // O "PUT" si creaste un @PutMapping en Java
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alumnoActualizado),
    });

    if (respuesta.ok) {
      alert("¡Alumno actualizado correctamente!");

      // Limpiamos las cajas para no dejar basura
      document.getElementById("act-id").value = "";
      document.getElementById("act-nombre").value = "";
      document.getElementById("act-paterno").value = "";
      document.getElementById("act-materno").value = "";
      document.getElementById("act-email").value = "";
      document.getElementById("act-matricula").value = "";

      // Disparamos las funciones para recargar la tabla y ver los cambios
      mostrarTodo();
      activarModulo("modulo-mostrar");
    } else {
      alert("Error al actualizar. Revisa la consola.");
    }
  } catch (error) {
    console.error("Error de red:", error);
  }
}
async function eliminarAlumno() {
  const idParaBorrar = document.getElementById("elim-id").value;

  if (!idParaBorrar) {
    alert("Por favor, ingresa el ID del alumno que deseas eliminar.");
    return;
  }

  const confirmacion = confirm(
    `¿Estás ABSOLUTAMENTE SEGURO de que deseas eliminar al alumno con ID ${idParaBorrar}? Esta acción no se puede deshacer.`,
  );

  // Si el usuario le da a "Cancelar" en la alerta, abortamos la misión
  if (!confirmacion) {
    return;
  }

  // 3. Ejecución del Delete
  try {
    // Mandamos la petición con el método DELETE
    const respuesta = await fetch(
      "http://localhost:8081/api/alumnos/" + idParaBorrar,
      {
        method: "DELETE",
      },
    );

    if (respuesta.ok) {
      alert("Registro borrado permanentemente.");

      // Limpiamos la caja de texto
      document.getElementById("elim-id").value = "";

      // Magia visual: Recargamos la tabla y teletransportamos al usuario
      mostrarTodo();
      activarModulo("modulo-mostrar");
    } else {
      alert(
        "No se pudo eliminar. Es casi seguro que el ID " +
          idParaBorrar +
          " no existe en MySQL.",
      );
    }
  } catch (error) {
    console.error("Error crítico de red:", error);
  }
}
