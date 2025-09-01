/*let users = [];*/

    /// DATOS DE PRUEBA
    const users = [
   {
        fecha: "2025-08-31",
       usuario: "Militar",
        cedula: "12345678",
        apellidos: "Rincon Diaz",
        nombres: "Ophelia",
        area: "Logística",
        salida:""
    },
    {
        fecha: "2025-08-31",
        usuario: "Civil",
        cedula: "87654321",
        apellidos: "Perez Gomez",
        nombres: "Juan Carlos",
        area: "Seguridad",
        salida:""
    },
    {
        fecha: "2025-08-30",
        usuario: "Civil",
        cedula: "11223344",
        apellidos: "Lopez Martinez",
        nombres: "Ana Sofia",
        area: "Administrativa",
        salida:""
    },
    {
        fecha: "2025-08-29",
        usuario: "Militar",
        cedula: "44332211",
        apellidos: "Rodriguez Torres",
        nombres: "Luis Miguel",
        area: "Comando",
        salida:"2025-08-29"
    },{
        fecha: "2025-08-31",
       usuario: "Militar",
        cedula: "12345678",
        apellidos: "Rincon Diaz",
        nombres: "Ophelia",
        area: "Logística",
        salida:""
    },
    {
        fecha: "2025-08-31",
        usuario: "Civil",
        cedula: "87654321",
        apellidos: "Perez Gomez",
        nombres: "Juan Carlos",
        area: "Seguridad",
        salida:""
    },
    {
        fecha: "2025-08-30",
        usuario: "Civil",
        cedula: "11223344",
        apellidos: "Lopez Martinez",
        nombres: "Ana Sofia",
        area: "Administrativa",
        salida:""
    },
    {
        fecha: "2025-08-29",
        usuario: "Militar",
        cedula: "44332211",
        apellidos: "Rodriguez Torres",
        nombres: "Luis Miguel",
        area: "Comando",
        salida:"2025-08-29"
    }, {
        fecha: "2025-08-31",
       usuario: "Militar",
        cedula: "12345678",
        apellidos: "Rincon Diaz",
        nombres: "Ophelia",
        area: "Logística",
        salida:""
    },
    {
        fecha: "2025-08-31",
        usuario: "Civil",
        cedula: "87654321",
        apellidos: "Perez Gomez",
        nombres: "Juan Carlos",
        area: "Seguridad",
        salida:""
    },
    {
        fecha: "2025-08-30",
        usuario: "Civil",
        cedula: "11223344",
        apellidos: "Lopez Martinez",
        nombres: "Ana Sofia",
        area: "Administrativa",
        salida:""
    },
    {
        fecha: "2025-08-29",
        usuario: "Militar",
        cedula: "44332211",
        apellidos: "Rodriguez Torres",
        nombres: "Luis Miguel",
        area: "Comando",
        salida:"2025-08-29"
    },
    {
        fecha: "2025-08-28",
        usuario: "Militar",
        cedula: "55667788",
        apellidos: "Garcia Hernandez",
        nombres: "Clara Isabel",
        area: "Logística",
        salida:""
    }
];
////7


let editIndex = -1;

    function openProfileModal() {
      document.getElementById('profileModal').style.display = 'flex';
    }

    function closeProfileModal() {
      document.getElementById('profileModal').style.display = 'none';
    }

    function logout() {
      const modal = document.getElementById('modalRecuperar');
      const cargando = document.getElementById('cargandoRecuperar');
      modal.style.display = 'flex';
      cargando.style.display = 'block';
      setTimeout(() => {
        window.location.href = '/FrontEnd/Login/index.html';
      }, 4000);
    }

    window.onclick = function(event) {
      const modal = document.getElementById('profileModal');
      if (event.target === modal) {
        closeProfileModal();
      }
    }

    document.addEventListener('wheel', function(e) {
      if (e.target.closest('.table-container')) {
        return;
      }
      e.preventDefault();
    }, { passive: false });

    document.addEventListener('touchmove', function(e) {
      if (e.target.closest('.table-container')) {
        return;
      }
      e.preventDefault();
    }, { passive: false });

  


    function renderTable(filteredUsers = users) {
      const tbody = document.getElementById('userTable');
      tbody.innerHTML = '';
      filteredUsers.forEach((user, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${user.fecha}</td>
          <td>${user.usuario}</td>
          <td>${user.cedula}</td>
          <td>${user.apellidos}</td>
          <td>${user.nombres}</td>
          <td>${user.area}</td>
          <td>${user.salida}</td>
          
          
          
          <td class="action-btns">
            <button class="btn-Open" onclick="window.location.href='/FrontEnd/HomePage/RegistrosHistorico/verRegistro/index.html'">
              <img src="/Sources/iconOjo.png" style="width: 20px;">
            </button>
            <button class="btn-Export" onclick="exportToExcel(${index})">
              <img src="/Sources/iconExcel.png" style="width: 22px;">
            </button>
            
          </td>`;
        tbody.appendChild(tr);
      });
    }

    function filterTable() {
      const filterFecha = document.getElementById('filterFecha').value;
      const filterTipoU = document.getElementById('filterUser').value.toUpperCase();
      const filterNombres = document.getElementById('filterNombres').value.toUpperCase();
      const filterApellido = document.getElementById('filterApellido').value.toUpperCase();
      const filterArea = document.getElementById('filterArea').value.toUpperCase();
      const searchCedula = document.getElementById('searchCedula').value;
      

      const filtered = users.filter(user => {
        return (
          (filterFecha ? user.fecha.toUpperCase().includes(filterFecha) : true) &&
          (filterTipoU ? user.usuario.toUpperCase().includes(filterTipoU) : true) &&
          (filterArea ? user.area.toUpperCaseCase().includes(filterArea) : true) &&
          (filterNombres ? user.nombres.toUpperCase().includes(filterNombres) : true) &&
          (filterApellido ? user.apellido.toUpperCase().includes(filterApellido) : true) &&
          (searchCedula ? user.cedula.startsWith(searchCedula) : true)
        );
      });

      renderTable(filtered);
    }

    function filterOptions(field) {
      // Simulación de filtrado para datalist (puedes implementar un filtrado dinámico más avanzado si es necesario)
    }

    renderTable();






    function filterTable() {
  const fecha = document.getElementById("filterFecha").value.trim();
  const apellidos = document.getElementById("filterApellido").value.trim();
  const nombres = document.getElementById("filterNombres").value.trim();
  const area = document.getElementById("filterArea").value.trim();
  const cedula = document.getElementById("searchCedula").value.trim();
  const usuario = document.getElementById("filterUser").value.trim();

  console.log("Buscando con filtros:", { fecha, apellidos, nombres, area, cedula, usuario });
  // 👉 Aquí llamas a tu lógica real de filtrado en tabla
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
 localStorage.removeItem('flow_inside');
const salida = document.getElementById('salida');
const entrada = document.getElementById('ingreso');
let flow_inside = 0;

function redirection() {
    salida.addEventListener('click', function() {
        flow_inside = 1;
        localStorage.setItem('flow_inside', flow_inside); // Guardar en localStorage
        window.location.href = '/FrontEnd/HomePage/RegistroIngreso/Redireccion/index.html';
    });

    entrada.addEventListener('click', function() {
        flow_inside = 2;
        localStorage.setItem('flow_inside', flow_inside); // Guardar en localStorage
        window.location.href = '/FrontEnd/HomePage/RegistroIngreso/Redireccion/index.html';
    });
}

// Llamar a la función para inicializar los event listeners
redirection();




  function exportAllToExcel() {
            // Datos de los usuarios del arreglo global.
            const records = users;

            // Encabezados de la tabla.
            const headers = Object.keys(records[0]);
            
            // Convierte los datos a formato CSV.
            const csv = [
                headers.join(','), // Fila de encabezados
                ...records.map(row => headers.map(fieldName => JSON.stringify(row[fieldName])).join(','))
            ].join('\n');

            // Crea un objeto Blob y un URL temporal para la descarga.
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);

            link.setAttribute('href', url);
            link.setAttribute('download', 'registros.csv'); // Usa la extensión .xls para que Excel lo abra directamente.
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }

function exportToExcel(rowIndex) {
            // Se crea un nuevo arreglo que contiene solo el registro seleccionado.
            const records = [users[rowIndex]];

            // Encabezados de la tabla.
            const headers = Object.keys(records[0]);
            
            // Convierte los datos a formato CSV, usando una tabulación como delimitador.
            const csv = [
                headers.join(','), // Fila de encabezados
                ...records.map(row => headers.map(fieldName => {
                    const value = row[fieldName];
                    // Si el valor contiene comas, comillas o saltos de línea, lo encierra en comillas dobles.
                    return typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n')) ? `"${value.replace(/"/g, '""')}"` : value;
                }).join(','))
            ].join('\n');

            // Crea un objeto Blob y un URL temporal para la descarga.
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);

            link.setAttribute('href', url);
            link.setAttribute('download', `registro_${records[0].cedula}.csv`); // La extensión .xls funciona con archivos CSV.
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
