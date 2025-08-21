// Funci贸n para ocultar la barra de direcciones en dispositivos m贸viles
function hideAddressBar() {
    if(!window.location.hash) {
        if(document.height < window.outerHeight) {
            document.body.style.height = (window.outerHeight + 50) + 'px';
        }
        setTimeout(function() {
            window.scrollTo(0, 1);
        }, 50);
    }
}

// Ejecutar al cargar y al cambiar orientaci贸n
window.addEventListener('load', hideAddressBar);
window.addEventListener('orientationchange', hideAddressBar);

document.addEventListener('DOMContentLoaded', function() {
    // Verificar si hay una sesi贸n activa
    const isLoggedIn = sessionStorage.getItem('shrineLoggedIn');
    
    if (isLoggedIn === 'true') {
        // Si ya est谩 autenticado, mostrar el contenido principal
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
    }
    
    // Funcionalidad de login
    const loginBtn = document.getElementById('login-btn');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('error-message');
    
    loginBtn.addEventListener('click', function() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        if (username === 'wnkffx' && password === '1111') {
            // Credenciales correctas, guardar sesi贸n y mostrar contenido
            sessionStorage.setItem('shrineLoggedIn', 'true');
            document.getElementById('login-section').style.display = 'none';
            document.getElementById('main-content').style.display = 'block';
        } else {
            // Credenciales incorrectas, mostrar mensaje de error
            errorMessage.textContent = 'Usuario o contrase帽a incorrectos';
            errorMessage.style.display = 'block';
            
            // Limpiar el mensaje de error despu茅s de 3 segundos
            setTimeout(() => {
                errorMessage.style.display = 'none';
            }, 3000);
        }
    });
    
    // Permitir login con Enter en los campos de texto
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            loginBtn.click();
        }
    });
    
    usernameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            passwordInput.focus();
        }
    });
    
    // La funcionalidad de cierre de sesi贸n ha sido eliminada
    
    // Funcionalidad para los checkboxes
    const checkboxes = document.querySelectorAll('.checkbox');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('click', function() {
            this.classList.toggle('checked');
            if (this.classList.contains('checked')) {
                this.style.backgroundColor = '#8A2BE2'; // Color morado
                // A帽adir flecha de verificaci贸n blanca
                if (!this.querySelector('.check-arrow')) {
                    const checkArrow = document.createElement('div');
                    checkArrow.className = 'check-arrow';
                    
                    // Crear imagen SVG de flecha de verificaci贸n
                    const svgCheck = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                    svgCheck.setAttribute('width', '16');
                    svgCheck.setAttribute('height', '16');
                    svgCheck.setAttribute('viewBox', '0 0 24 24');
                    
                    // Crear el path de la flecha de verificaci贸n
                    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                    path.setAttribute('d', 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z');
                    path.setAttribute('fill', '#ffffff');
                    
                    // A帽adir el path al SVG
                    svgCheck.appendChild(path);
                    
                    // A帽adir el SVG al contenedor
                    checkArrow.appendChild(svgCheck);
                    
                    checkArrow.style.position = 'absolute';
                    checkArrow.style.top = '50%';
                    checkArrow.style.left = '50%';
                    checkArrow.style.transform = 'translate(-50%, -50%)';
                    
                    this.appendChild(checkArrow);
                }
            } else {
                this.style.backgroundColor = 'transparent';
                // Eliminar flecha blanca
                const arrow = this.querySelector('.check-arrow');
                if (arrow) {
                    this.removeChild(arrow);
                }
                // Tambi茅n eliminar el logo de Drive si existe (para compatibilidad)
                const driveLogo = this.querySelector('.drive-logo');
                if (driveLogo) {
                    this.removeChild(driveLogo);
                }
            }
        });
    });

    // Funcionalidad para los radio buttons
    const radios = document.querySelectorAll('.radio');
    
    radios.forEach(radio => {
        radio.addEventListener('click', function() {
            // Desmarcar todos los radios
            radios.forEach(r => {
                r.classList.remove('selected');
            });
            
            // Marcar el radio actual
            this.classList.add('selected');
        });
    });

    // Funcionalidad para el slider
    const slider = document.querySelector('input[type="range"]');
    const sliderValue = document.querySelector('.slider span');
    
    slider.addEventListener('input', function() {
        sliderValue.textContent = `Fov ${this.value}`;
    });

    // Funcionalidad para el dropdown
    const dropdown = document.querySelector('.dropdown');
    
    dropdown.addEventListener('change', function() {
        console.log('Opci贸n seleccionada:', this.value);
    });

    // Funcionalidad para el bot贸n de inyectar
    const injectButton = document.querySelector('.button');
    
    // Funcionalidad para las pesta帽as
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.content');
    
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            // Desactivar todas las pesta帽as
            tabs.forEach(t => {
                t.classList.remove('active');
                t.style.backgroundColor = '#8A2BE2'; // Restaurar color morado
                t.style.color = 'white';
            });
            
            // Activar la pesta帽a actual
            tab.classList.add('active');
            tab.style.backgroundColor = 'white'; // Cambiar a blanco cuando est谩 activo
            tab.style.color = '#333';
            
            // Ocultar todos los contenidos
            contents.forEach(c => c.style.display = 'none');
            
            // Mostrar el contenido actual
            contents[index].style.display = 'block';
        });
    });
    
    // Inicializar la primera pesta帽a como activa
    if (tabs.length > 0) {
        tabs[0].click();
    }
});;
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('injectBtn');
  const status = document.getElementById('status');

  if (btn) {
    btn.addEventListener('click', () => {
      // Cambiar apariencia del botón
      btn.textContent = "INYECTADO ✅";
      btn.classList.add("ok");
      btn.disabled = true;
      if (status) status.textContent = "Funciones inyectadas correctamente.";

      // Intentar abrir Free Fire
      if (/android/i.test(navigator.userAgent)) {
        window.location.href = "intent://#Intent;scheme=freefire;package=com.dts.freefireth;end";
        setTimeout(() => {
          window.location.href = "https://play.google.com/store/apps/details?id=com.dts.freefireth";
        }, 1500);
      } else if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
        window.location.href = "https://apps.apple.com/app/id1300146617";
      } else {
        alert("Disponible solo en iOS/Android");
      }
    });
  }
});