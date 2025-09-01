localStorage.removeItem("authFlow");
localStorage.removeItem("email");

document.addEventListener('DOMContentLoaded', function() {
  const enlace = document.querySelector('a#RecoveryPassword');
  const modal = document.getElementById('modalRecuperar');
  const cargando = document.getElementById('cargandoRecuperar');
  const form = document.querySelector('form.card');

  // Recuperar contraseña
  if (enlace && modal && cargando) {
    enlace.addEventListener('click', function(e) {
      localStorage.setItem("authFlow", "recovery"); 
      e.preventDefault();
      modal.style.display = 'flex';
      cargando.style.display = 'block';
      setTimeout(function() {
        window.location.href = '/FrontEnd/RecoveryPassword/index.html';
      }, 4000);
    });
  }

  // Login con validación de documento
  if (form && modal && cargando) {
    form.addEventListener('submit', function(e) {
      e.preventDefault(); // Evita envío inmediato

      const documento = document.getElementById('documento').value.trim();
      const password = document.getElementById('password').value.trim();

      // Validación de longitud
      if (documento.length < 8 || documento.length > 10) {
        alert("El documento debe tener entre 8 y 10 números.");
        return;
      }

      // Validar que sea solo números (aunque ya tienes oninput)
      if (!/^\d+$/.test(documento)) {
        alert("El documento solo debe contener números.");
        return;
      }

      // Validar que no se deje vacío el password
      if (password.length === 0) {
        alert("Debe ingresar la contraseña.");
        return;
      }

      //  Si pasa las validaciones
      localStorage.setItem("authFlow", "login"); 
      modal.style.display = 'flex';
      cargando.style.display = 'block';
      setTimeout(function() {
        window.location.href = '/FrontEnd/2FA/index.html'; 
      }, 4000);
    });
  }
});



