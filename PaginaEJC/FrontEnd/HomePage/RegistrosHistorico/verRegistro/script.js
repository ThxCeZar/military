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

const registro = JSON.parse(localStorage.getItem("registroSeleccionado"));
    if (registro) {
      document.getElementById("detalle-fecha").textContent = registro.fecha;
      document.getElementById("detalle-cedula").textContent = registro.cedula;
      document.getElementById("detalle-grado").textContent = registro.grado;
      document.getElementById("detalle-brigada").textContent = registro.brigada;
      document.getElementById("detalle-apellidos").textContent = registro.apellidos;
      document.getElementById("detalle-nombres").textContent = registro.nombres;
      document.getElementById("detalle-unidad").textContent = registro.unidad;
      document.getElementById("detalle-area").textContent = registro.area;
      document.getElementById("detalle-proposito").textContent = registro.proposito;
      // Mostrar foto si existe
       if (registro.foto) {
        const fotoElement = document.createElement("img");
        fotoElement.src = registro.foto;
        fotoElement.alt = "Foto";
        document.getElementById("detalle-foto").innerHTML = "";
        document.getElementById("detalle-foto").appendChild(fotoElement);
      } else {
        document.getElementById("detalle-foto").textContent = "No disponible";
      } 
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



