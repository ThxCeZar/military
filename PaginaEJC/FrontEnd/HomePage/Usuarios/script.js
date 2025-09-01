// ================================================
//                 Variables globales
// ================================================
let users = [];
let mode = 'create'; // 'create' o 'update'
let currentCedula = null;

// ================================================
//           Abrir y cerrar modales
// ================================================
function openProfileModal() {
  document.getElementById('profileModal').style.display = 'flex';
}

function closeProfileModal() {
  document.getElementById('profileModal').style.display = 'none';
}

// ================================================
//                  Logout
// ================================================
function logout() {
  const modal = document.getElementById('modalRecuperar');
  const cargando = document.getElementById('cargandoRecuperar');
  modal.style.display = 'flex';
  cargando.style.display = 'block';
  setTimeout(() => {
    window.location.href = '/FrontEnd/Login/index.html';
  }, 4000);
}

// ================================================
//          Mostrar y ocultar Home/Submenu
// ================================================
function enableHome() {
  document.getElementById('divSubmenu').style.display = 'grid';
  document.querySelector('#salida img').style.display = 'inline';
  document.querySelector('#ingreso img').style.display = 'inline';
}

function disableHome() {
  document.getElementById('divSubmenu').style.display = 'none';
}

// ================================================
//            Redirección ingreso/salida
// ================================================
function redirection() {
  const salida = document.getElementById('salida');
  const entrada = document.getElementById('ingreso');

  salida.addEventListener('click', () => {
    localStorage.setItem('flow_inside', 1);
    window.location.href = '/FrontEnd/HomePage/RegistroIngreso/Redireccion/index.html';
  });

  entrada.addEventListener('click', () => {
    localStorage.setItem('flow_inside', 2);
    window.location.href = '/FrontEnd/HomePage/RegistroIngreso/Redireccion/index.html';
  });
}

redirection();

// ================================================
//          Manejo de clic fuera de modal
// ================================================
window.onclick = function(event) {
  const modal = document.getElementById('profileModal');
  if (event.target === modal) {
    closeProfileModal();
  }
}

// ================================================
//            Scroll y touch deshabilitado
// ================================================
document.addEventListener('wheel', function(e) {
  if (!e.target.closest('.table-container')) e.preventDefault();
}, { passive: false });

document.addEventListener('touchmove', function(e) {
  if (!e.target.closest('.table-container')) e.preventDefault();
}, { passive: false });

// ================================================
//        Abrir modal crear/editar usuario
// ================================================
async function openModal(action, cedula = null) {
  mode = action;
  currentCedula = cedula;
  const modal = document.getElementById('modalUsuario');
  const btnGuardar = document.getElementById('btnGuardar');
  const modalTitulo = document.getElementById('modalTitulo');
  modal.style.display = 'flex';
  btnGuardar.textContent = action === 'create' ? 'Crear' : 'Actualizar';
  modalTitulo.textContent = action === 'create' ? 'Crear Usuario Militar' : 'Actualizar Usuario Militar';

  const cedulaInput = document.getElementById('cedula');
  cedulaInput.readOnly = (action === 'update');

  if (action === 'update' && cedula) {
    // Fetch datos del usuario
    const response = await fetch(`/api/usuarios/${cedula}`);
    if (!response.ok) {
      alert('Error cargando usuario');
      return;
    }
    const user = await response.json();

    cedulaInput.value = user.cedula;
    document.getElementById('apellidos').value = user.apellidos;
    document.getElementById('nombres').value = user.nombres;
    document.getElementById('grado').value = user.gradoId;
    document.getElementById('brigada').value = user.brigadaId;
    document.getElementById('unidad').value = user.unidadId;
    document.getElementById('correo').value = user.correo;

    const preview = document.getElementById('preview');
    if (user.photo) {
      preview.src = `data:image/jpeg;base64,${user.photo}`;
      preview.style.display = 'block';
    } else {
      preview.style.display = 'none';
    }
  } else {
    clearForm();
  }
}

document.getElementById('btnCancelar').onclick = () => {
  document.getElementById('modalUsuario').style.display = 'none';
}

// ================================================
//            Previsualización de foto
// ================================================
document.getElementById('foto').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = ev => {
      document.getElementById('preview').src = ev.target.result;
      document.getElementById('preview').style.display = 'block';
    };
    reader.readAsDataURL(file);
  }
});

// ================================================
//           Guardar/Actualizar usuario
// ================================================
document.getElementById('btnGuardar').onclick = async () => {
  const cedula = document.getElementById('cedula').value;
  const apellidos = document.getElementById('apellidos').value;
  const nombres = document.getElementById('nombres').value;
  const gradoId = document.getElementById('grado').value;
  const brigadaId = document.getElementById('brigada').value;
  const unidadId = document.getElementById('unidad').value;
  const correo = document.getElementById('correo').value;
  const fotoFile = document.getElementById('foto').files[0];

  const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (cedula.length < 8 || cedula.length > 10 || isNaN(cedula)) { alert('Cédula debe tener entre 8 y 10 números'); return; }
  if (!regexCorreo.test(correo)) { alert('Correo inválido'); return; }
  if (!cedula || !apellidos || !nombres || !gradoId || !brigadaId || !unidadId || !correo) {
    alert('Todos los campos son obligatorios'); return;
  }
  if (mode === 'create' && !fotoFile) { alert('Foto requerida para creación'); return; }

  const formData = new FormData();
  formData.append('cedula', cedula);
  formData.append('apellidos', apellidos);
  formData.append('nombres', nombres);
  formData.append('gradoId', gradoId);
  formData.append('brigadaId', brigadaId);
  formData.append('unidadId', unidadId);
  formData.append('correo', correo);
  if (fotoFile) formData.append('foto', fotoFile);

  const url = mode === 'create' ? '/api/usuarios' : `/api/usuarios/${currentCedula}`;
  const method = mode === 'create' ? 'POST' : 'PUT';

  const response = await fetch(url, { method, body: formData });
  if (response.ok) {
    document.getElementById('modalUsuario').style.display = 'none';
    loadUsers(); // Refresh tabla
  } else {
    const err = await response.json();
    alert(err.error || 'Error guardando');
  }
}

// ================================================
//                 Limpiar formulario
// ================================================
function clearForm() {
  ['cedula','apellidos','nombres','grado','brigada','unidad','correo','foto'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('preview').style.display = 'none';
}

// ================================================
//           Renderizar tabla de usuarios
// ================================================
function renderTable(users) {
  const tbody = document.getElementById('userTable');
  tbody.innerHTML = '';
  users.forEach(user => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${user.cedula}</td>
      <td>${user.apellidos}</td>
      <td>${user.nombres}</td>
      <td>${user.grado}</td>
      <td>${user.brigada}</td>
      <td>${user.unidad}</td>
      <td>${user.correo}</td>
      <td class="action-btns">
        <button class="btn btn-primary" onclick="openModal('update', '${user.cedula}')">✏️</button>
        <button class="btn btn-danger" onclick="deleteUser('${user.cedula}')">🗑️</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

// ================================================
//           Cargar usuarios desde DB
// ================================================
async function loadUsers(filters = {}) {
  let url = '/api/usuarios?';
  if (filters.grado) url += `grado=${filters.grado}&`;
  if (filters.brigada) url += `brigada=${filters.brigada}&`;
  if (filters.unidad) url += `unidad=${filters.unidad}&`;
  if (filters.cedula) url += `cedula=${filters.cedula}&`;

  const response = await fetch(url);
  if (response.ok) {
    users = await response.json();
    renderTable(users);
  } else {
    alert('Error cargando usuarios');
  }
}

// ================================================
//           Filtrar tabla de usuarios
// ================================================
function filterTable() {
  const filterGrado = document.getElementById('filterGrado').value;
  const filterBrigada = document.getElementById('filterBrigada').value;
  const filterUnidad = document.getElementById('filterUnidad').value;
  const searchCedula = document.getElementById('searchCedula').value;

  loadUsers({
    grado: filterGrado,
    brigada: filterBrigada,
    unidad: filterUnidad,
    cedula: searchCedula
  });
}

// ================================================
//           Eliminar usuario
// ================================================
async function deleteUser(cedula) {
  if (confirm('¿Seguro de eliminar este usuario?')) {
    const response = await fetch(`/api/usuarios/${cedula}`, { method: 'DELETE' });
    if (response.ok) {
      loadUsers();
    } else {
      alert('Error eliminando');
    }
  }
}

// ================================================
//           Cargar selects desde backend
// ================================================
async function cargarSelects() {
  const API_BASE = "https://tu-backend.onrender.com/api"; // Ajusta si local

  const selects = [
    { id: "grado", endpoint: "grados", valueKey: "id", textKey: "nombre" }, // Cambiado ID a 'grado' (asumiendo <select id="grado">)
    { id: "brigada", endpoint: "brigadas", valueKey: "id", textKey: "nombre" },
    { id: "unidad", endpoint: "unidades", valueKey: "id", textKey: "nombre" },
  ];

  // También cargar para filtros si son selects
  const filterSelects = [
    { id: "filterGrado", endpoint: "grados", valueKey: "nombre", textKey: "nombre" }, // Filtros por nombre
    { id: "filterBrigada", endpoint: "brigadas", valueKey: "nombre", textKey: "nombre" },
    { id: "filterUnidad", endpoint: "unidades", valueKey: "nombre", textKey: "nombre" },
  ];

  // Función para cargar un select
  async function loadSelect(sel) {
    const selectElement = document.getElementById(sel.id);
    try {
      const res = await fetch(`${API_BASE}/${sel.endpoint}`);
      if (!res.ok) throw new Error(`Error cargando ${sel.endpoint}`);
      const data = await res.json();

      selectElement.innerHTML = '<option value="">Seleccione...</option>'; // Limpiar

      data.forEach(item => {
        const option = document.createElement("option");
        option.value = item[sel.valueKey];
        option.textContent = item[sel.textKey];
        selectElement.appendChild(option);
      });
    } catch (err) {
      console.error(`Error cargando ${sel.id}:`, err);
    }
  }

  // Cargar todos
  selects.forEach(loadSelect);
  filterSelects.forEach(loadSelect); // Si filtros son selects
}

// ================================================
//        Inicialización al cargar la página
// ================================================
document.addEventListener('DOMContentLoaded', async () => {
  await cargarSelects();
  await loadUsers();

  // Listeners para filtros (si son inputs, change event)
  ['filterGrado', 'filterBrigada', 'filterUnidad', 'searchCedula'].forEach(id => {
    document.getElementById(id).addEventListener('change', filterTable);
  });
});