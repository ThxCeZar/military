const salida = document.getElementById('salida');
const entrada = document.getElementById('ingreso');

function openProfileModal() {
            document.getElementById('profileModal').style.display = 'flex';
        }

        function closeProfileModal() {
            document.getElementById('profileModal').style.display = 'none';
        }

        // Logout function
        function logout() {
            const enlace = document.getElementById('btnClose');
            const modal = document.getElementById('modalRecuperar');
            const cargando = document.getElementById('cargandoRecuperar');
            if (enlace && modal && cargando) {
                enlace.addEventListener('click', function(e) {
                localStorage.setItem("authFlow", "dashboard"); 
                e.preventDefault();
                modal.style.display = 'flex';
                cargando.style.display = 'block';
                setTimeout(function() {
                    window.location.href = '/FrontEnd/Login/index.html';
                }, 4000);
                });
            }
        }


        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('profileModal');
            if (event.target === modal) {
                closeProfileModal();
            }
        }

        // Prevent page scroll
        document.addEventListener('wheel', function(e) {
            if (e.target.closest('.content-scroll-container')) {
                return; // Allow scrolling in content area
            }
            e.preventDefault();
        }, { passive: false });

        document.addEventListener('touchmove', function(e) {
            if (e.target.closest('.content-scroll-container')) {
                return; // Allow scrolling in content area
            }
            e.preventDefault();
        }, { passive: false });



document.addEventListener("DOMContentLoaded", () => {
  // Fecha automática
  const fechaInput = document.getElementById("fechaIngreso");
  const fechaActual = new Date().toLocaleString();
  fechaInput.value = fechaActual;

  // Cámara Web
  const video = document.getElementById("video");
  const canvas = document.getElementById("canvas");
  const photo = document.getElementById("photo");
  const captureBtn = document.getElementById("captureBtn");

  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        video.srcObject = stream;
      })
      .catch(err => {
        console.error("Error al acceder a la cámara: ", err);
      });
  }

  captureBtn.addEventListener("click", () => {
    const context = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    photo.src = canvas.toDataURL("image/png");
  });
});

document.getElementById("btnBuscar").addEventListener("input", function (e) {
  this.value = this.value.replace(/[^0-9]/g, ""); // Elimina todo lo que no sea número
}); 



// ====== BÚSQUEDA + MODAL + EXPORTACIÓN ======
document.addEventListener("DOMContentLoaded", () => {
  const formBusqueda = document.getElementById("formBusqueda");
  const modal = document.getElementById("popupResultados");
  const cerrarBtn = modal.querySelector(".cerrar");
  const tbody = document.getElementById("contenedorResultados");
  const btnExportarTodo = document.getElementById("btnExportarTodo");

  // Variable global para exportaciones
  window.registrosGlobal = [];

  // Abrir modal al buscar (submit)
  formBusqueda.addEventListener("submit", (e) => {
    e.preventDefault();

    const cedula = (document.getElementById("buscarCedula").value || "").trim();
    const area   = document.getElementById("buscarArea").value || "";
    const fecha  = document.getElementById("buscarFecha").value || "";

    // 🔹 Simulación (reemplaza con tu fetch a la API)
    const registros = [
      {
        fechaHora: "2025-08-26 10:30",
        cedula: "123456789",
        grado: "Cabo",
        apellidos: "Pérez",
        nombres: "Juan Carlos",
        brigada: "Brigada A",
        unidad: "Batallón A",
        area: "Administrativa",
        proposito: "Reunión interna"
      },
      {
        fechaHora: "2025-08-26 12:15",
        cedula: "987654321",
        grado: "Teniente",
        apellidos: "Gómez",
        nombres: "Luis Alberto",
        brigada: "Brigada B",
        unidad: "Comando B",
        area: "Operativa",
        proposito: "Inspección"
      }
    ]
    // Ejemplo de filtrado local (opcional)
    .filter(r =>
      (cedula === "" || r.cedula.includes(cedula)) &&
      (area   === "" || r.area === area) &&
      (fecha  === "" || r.fechaHora.includes(fecha))
    );

    // Guarda para exportación
    window.registrosGlobal = registros; 

    // Pinta filas (incluye botón por fila)
    tbody.innerHTML = "";
    if (registros.length === 0) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align:center;">No hay resultados</td></tr>`;
    } else {
      registros.forEach((reg, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${reg.fechaHora}</td>
          <td>${reg.cedula}</td>
          <td>${reg.grado}</td>
          <td>${reg.apellidos}</td>
          <td>${reg.nombres}</td>
          <td>${reg.brigada}</td>
          <td>${reg.unidad}</td>
          <td>${reg.area}</td>
          <td>${reg.proposito}</td>
          <td><button type="button" class="btn-export btn-export-row" data-index="${idx}">Exportar</button>
          <button type="button" class="btn-export btn-export-row"onclick="verRegistro(this)">Ver</button></td>
        `;
        tbody.appendChild(tr);
      });
    }

    // Muestra el modal
    modal.style.display = "flex";
  });

  // Cerrar modal (X)
  cerrarBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Cerrar modal click fuera
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Delegación: exportar fila individual
  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-export-row");
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    const fila = window.registrosGlobal[idx];
    if (!fila) return;

    // Exporta UNA fila con encabezados en español y orden correcto
    exportarExcelAOA(
      [["Fecha y hora","Cédula","Grado","Apellidos","Nombres","Brigada","Unidad asignada","Área de visita","Propósito de salida"],
       [fila.fechaHora, fila.cedula, fila.grado, fila.apellidos, fila.nombres,file.brigada, fila.unidad, fila.area, fila.proposito]],
      "registro_individual.xlsx"
    );
  });

  // Exportar TODO
  btnExportarTodo.addEventListener("click", () => {
    const data = window.registrosGlobal || [];
    const aoa = [
      ["Fecha y hora","Cédula","Grado","Apellidos","Nombres","Brigada","Unidad asignada","Área de visita","Propósito de salida"]
    ];
    data.forEach(reg => {
      aoa.push([reg.fechaHora, reg.cedula, reg.grado, reg.apellidos, reg.nombres,reg.brigada, reg.unidad, reg.area, reg.proposito]);
    });
    exportarExcelAOA(aoa, "registros_completos.xlsx");
  });

  // Utilidad: exportar a Excel con encabezados en español (AOA)
  function exportarExcelAOA(aoa, nombreArchivo) {
    if (typeof XLSX === "undefined") {
      console.error("SheetJS no cargó. Revisa la etiqueta <script> del CDN.");
      alert("No se pudo exportar: librería XLSX no disponible.");
      return;
    }
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Registros");
    XLSX.writeFile(wb, nombreArchivo);
  }
});
function verRegistro(btn) {
  // Obtener la fila asociada al botón
  const fila = btn.closest("tr");
  const datos = {
    fecha: fila.cells[0].textContent,
    cedula: fila.cells[1].textContent,
    grado: fila.cells[2].textContent,
    brigada: fila.cells[3].textContent,
    apellidos: fila.cells[4].textContent,
    nombres: fila.cells[5].textContent,
    unidad: fila.cells[6].textContent,
    area: fila.cells[7].textContent,
    proposito: fila.cells[8].textContent,
    foto: fila.cells[9].textContent
  };

  // Guardar en localStorage para llevarlo a la otra página
  localStorage.setItem("registroSeleccionado", JSON.stringify(datos));

  // Redirigir a la página de detalle
  window.location.href = "/FrontEnd/HomePage/RegistroIngreso/verRegistro/index.html";
}
function enableHome() {
    // Obtener el div con id="home"
    const homeDiv = document.getElementById('divSubmenu');
    // Cambiar el estilo para hacerlo visible
    homeDiv.style.display = 'grid'; // O 'block' según el diseño

    const salidaImg = document.querySelector('#salida img');
    const ingresoImg = document.querySelector('#ingreso img');

    salidaImg.style.display = 'inline';   
    ingresoImg.style.display = 'inline';

}
function disableHome() {
    // Obtener el div con id="home"
    const homeDiv = document.getElementById('divSubmenu');
    // Cambiar el estilo para hacerlo visible
    homeDiv.style.display = 'none'; // O 'block' según el diseño
}




let flow_inside = 0;
document.addEventListener("DOMContentLoaded", () => {
    const salida = document.getElementById('salida');
    const entrada = document.getElementById('ingreso');

    if (salida) {
        salida.addEventListener('click', () => {
            let flow_inside = 1;
            localStorage.setItem('flow_inside', flow_inside);
            window.location.href = '/FrontEnd/HomePage/RegistroIngreso/Redireccion/index.html';
        });
    }

    if (entrada) {
        entrada.addEventListener('click', () => {
            let flow_inside = 2;
            localStorage.setItem('flow_inside', flow_inside);
            window.location.href = '/FrontEnd/HomePage/RegistroIngreso/Redireccion/index.html';
        });
    }
});

