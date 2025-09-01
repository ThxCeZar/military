const form = document.querySelector('form');
const modal = document.getElementById('modalRecuperar');
const cargando = document.getElementById('cargandoRecuperar');


if (form && modal && cargando) {
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita el envío real
        modal.style.display = 'flex';
        cargando.style.display = 'block';
        setTimeout(function() {
            window.location.href = '/FrontEnd/Login/index.html'; // Redirige a la página de inicio de sesión
        }, 4000); // Cambia el tiempo y la ruta si lo deseas
    });
}