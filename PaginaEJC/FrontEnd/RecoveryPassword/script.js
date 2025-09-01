const form = document.querySelector('form');
const modal = document.getElementById('modalRecuperar');
const cargando = document.getElementById('cargandoRecuperar');


if (form && modal && cargando) {
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita el envío real
        modal.style.display = 'flex';
        cargando.style.display = 'block';
        setTimeout(function() {
            localStorage.setItem('email', document.getElementById('email').value);
            window.location.href = '/FrontEnd/2FA/index.html'; 
        }, 4000); // Cambia el tiempo y la ruta si lo deseas
    });
}