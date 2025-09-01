document.addEventListener('DOMContentLoaded', function() {
  const inputs = document.querySelectorAll('.code-input');
  const hiddenInput = document.getElementById('code');
  const form = document.getElementById('codeForm');
  const errorLabel = document.getElementById('mssError');
  const resendButton = document.getElementById('resendCode');
  const returnButton = document.getElementById('returnToLogin');

  // Manejo de los inputs del código
  inputs.forEach((input, idx) => {
    input.addEventListener('input', (e) => {
      // Solo permite números y letras
      input.value = input.value.replace(/[^a-zA-Z0-9]/g, '');
      // Salta al siguiente input si hay valor
      if (input.value && idx < inputs.length - 1) {
        inputs[idx + 1].focus();
      }
      // Actualiza el input oculto
      hiddenInput.value = Array.from(inputs).map(i => i.value).join('');
      console.log(hiddenInput.value);
      // Limpia el mensaje de error si el usuario empieza a escribir
      errorLabel.textContent = '';
    });
    
    input.addEventListener('keydown', (e) => {
      // Retroceso: salta al anterior si está vacío
      if (e.key === 'Backspace' && !input.value && idx > 0) {
        inputs[idx - 1].focus();
      }
    });
  });

  // Validación del formulario al enviar
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const allFilled = Array.from(inputs).every(input => input.value.length === 1);
    if (!allFilled) {
      errorLabel.textContent = 'Por favor, complete todos los campos del código.';
      return;
    }
    
    // Si todos los campos están llenos, proceder con el flujo
    const modal = document.getElementById('modalRecuperar');
    const cargando = document.getElementById('cargandoRecuperar');
    if (modal && cargando) {
      modal.style.display = 'flex';
      cargando.style.display = 'block';
      const flow = localStorage.getItem("authFlow");
      setTimeout(function() {
        if (flow === "login") {
          window.location.href = '/FrontEnd/HomePage/Dashboard/index.html';
        } else if (flow === "recovery") {
          window.location.href = '/FrontEnd/ConfirmPassword/index.html';
        }
      }, 4000);
    }
  });

  // Manejo del botón de reenviar código
  if (resendButton) {
    resendButton.addEventListener('click', function() {
      // Mostrar el modal de reenviar
      const modal = document.getElementById('modalResend');
      const cargando = document.getElementById('cargandoResend');
      if (modal && cargando) {
        modal.style.display = 'flex';
        cargando.style.display = 'block';
        setTimeout(function() {
          window.location.reload();
        }, 4000);
      }
    });
  }

  // Manejo del botón de volver al inicio de sesión
  if (returnButton) {
    returnButton.addEventListener('click', function() {
      // Mostrar el modal de volver
      const modal = document.getElementById('modalReturn');
      const cargando = document.getElementById('cargandoReturn');
      if (modal && cargando) {
        modal.style.display = 'flex';
        cargando.style.display = 'block';
        setTimeout(function() {
          window.location.href = '/FrontEnd/Login/index.html';
        }, 4000);
      }
    });
  }

  // Supón que el correo está en localStorage
  const email = localStorage.getItem('email');
  const label = document.getElementById('correoLabel');
  if (email && label) {
    label.innerHTML = `Se envió un código de seguridad a su correo electrónico <b>${email}</b>. `;
    localStorage.removeItem('email');
  }

  // Configuración del temporizador de cuenta regresiva
  const countdownElement = document.getElementById('countdownTimer');
  // Supón que obtienes el tiempo de expiración desde la base de datos (en segundos)
  let timeLeft = 300; // Ejemplo: 5 minutos (300 segundos). Esto debería venir de la base de datos.

  function startCountdown() {
    const timer = setInterval(() => {
      if (timeLeft <= 0) {
        clearInterval(timer);
        countdownElement.textContent = 'Código expirado';
        // Deshabilitar el botón de enviar cuando el código expira
        document.getElementById('sendCode').disabled = true;
        // Habilitar el botón de reenviar cuando el código expira
        if (resendButton) {
          resendButton.disabled = false;
        }
        return;
      }
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;
      countdownElement.textContent = `(Válido por ${minutes}:${seconds < 10 ? '0' : ''}${seconds})`;
      // Habilitar el botón de reenviar cuando el tiempo llegue a 4:30 (270 segundos)
      if (timeLeft <= 270 && resendButton) {
        resendButton.disabled = false;
      }
      timeLeft--;
    }, 1000);
  }

  // Inicia el temporizador si el elemento existe
  if (countdownElement) {
    startCountdown();
  }
});