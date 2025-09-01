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

const militar = document.getElementById('imgMilitar');
const civil = document.getElementById('imgCivil');

function validador(event) {
    const band = localStorage.getItem('flow_inside');
    
    if (event.target.closest('#imgMilitar')) {
        if (band === '2') {
            // INGRESO MILITAR
            localStorage.removeItem('flow_inside');
            window.location.href = '/FrontEnd/HomePage/RegistroIngreso/militares/Ingreso/index.html';
        } else if (band === '1') {
            // SALIDA MILITAR
            localStorage.removeItem('flow_inside');
            window.location.href = '/FrontEnd/HomePage/RegistroIngreso/militares/Salida/index.html';
        } else {
            // Manejar caso en que flow_inside no esté definido
            console.warn('flow_inside no está definido en localStorage');
        }
    }
    if (event.target.closest('#imgCivil')) {
        if (band === '2') {
            // INGRESO civil
            localStorage.removeItem('flow_inside');
            window.location.href = '/FrontEnd/HomePage/RegistroIngreso/civiles/Ingreso/index.html';
        } else if (band === '1') {
            // SALIDA civil
            localStorage.removeItem('flow_inside');
            window.location.href = '/FrontEnd/HomePage/RegistroIngreso/civiles/Salida/index.html';
        } else {
            // Manejar caso en que flow_inside no esté definido
            console.warn('flow_inside no está definido en localStorage');
        }
    }
}

// Asignar el evento de clic al elemento militar
militar.addEventListener('click', validador);
civil.addEventListener('click', validador);

// Llamar a la función para inicializar los event listeners
redirection();

