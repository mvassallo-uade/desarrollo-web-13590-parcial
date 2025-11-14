document.addEventListener('DOMContentLoaded', function() {
  const body = document.body;
  const toggle = document.getElementById('modoToggle');

  function actualizarBoton() {
    if (toggle) {
      if (body.classList.contains('modo-oscuro')) {
        toggle.textContent = '☀️';
      } else {
        toggle.textContent = '🌙';
      }
    }
  }

  if (localStorage.getItem('modo') === 'oscuro') {
    body.classList.add('modo-oscuro');
  }
  
  actualizarBoton();

  if (toggle) {
    toggle.addEventListener('click', function() {
      body.classList.toggle('modo-oscuro');
      if (body.classList.contains('modo-oscuro')) {
        localStorage.setItem('modo', 'oscuro');
      } else {
        localStorage.setItem('modo', 'claro');
      }
      actualizarBoton();
    });
  }

  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const campos = form.querySelectorAll('input[required], textarea[required]');
      let valido = true;

      campos.forEach(campo => {
        const error = campo.parentElement.querySelector('.error');
        if (error) error.remove();
        if (campo.value.trim() === '') {
          const mensaje = document.createElement('p');
          mensaje.textContent = 'Este campo es obligatorio';
          mensaje.className = 'error';
          mensaje.style.color = 'red';
          mensaje.style.fontSize = '0.9rem';
          mensaje.style.marginTop = '4px';
          campo.parentElement.appendChild(mensaje);
          valido = false;
        }
      });

      if (valido) {
        alert('Mensaje enviado exitosamente');
        form.reset();
      }
    });
  }
});
