document.addEventListener('DOMContentLoaded', () => {

    // ── ELEMENTOS ──
    const authOverlay   = document.getElementById('auth-overlay');
    const navContact    = document.getElementById('nav-contact');
    const closeAuth     = document.getElementById('close-auth');
    const authTitle     = document.getElementById('auth-title');
    const authInputs    = document.getElementById('auth-inputs');
    const btnSubmit     = document.getElementById('btn-submit');
    const btnLoginView  = document.getElementById('btn-login-view');
    const btnRegisterView = document.getElementById('btn-register-view');
    const togglePassword = document.getElementById('toggle-password');
    const passwordField  = document.getElementById('password-field');
    const logo           = document.querySelector('.logo-area');
    const navToggle      = document.getElementById('nav-toggle');
    const navLinks       = document.getElementById('nav-links');

    // ── MENÚ HAMBURGUESA ──
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            navToggle.classList.toggle('open', isOpen);
            navToggle.setAttribute('aria-expanded', isOpen);
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (e) => {
                // Si el link tiene href real (no #), dejar navegar normalmente
                // Solo cerramos el menú
                navLinks.classList.remove('open');
                navToggle.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ── MODAL: ABRIR ──
    // Solo ejecutar si existe el modal (solo en index.html)
    if (!authOverlay) return;

    // Abrir desde el link "Acceso" del nav
    if (navContact) {
        navContact.addEventListener('click', (e) => {
            e.preventDefault();
            authOverlay.classList.remove('hidden');
            if (logo) logo.classList.add('cargando');
        });
    }

    // ── MODAL: CERRAR ──
    closeAuth.addEventListener('click', () => {
        cerrarModal();
    });

    // Cerrar al hacer click fuera del modal
    authOverlay.addEventListener('click', (e) => {
        if (e.target === authOverlay) {
            cerrarModal();
        }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !authOverlay.classList.contains('hidden')) {
            cerrarModal();
        }
    });

    function cerrarModal() {
        authOverlay.classList.add('hidden');
        authInputs.classList.add('hidden');
        if (btnSubmit) btnSubmit.classList.add('hidden');
        if (logo) logo.classList.remove('cargando');
        // Reset título
        authTitle.innerText = 'Acceso KPC';
    }

    // ── BOTONES INICIO SESIÓN / REGISTRO ──
    if (btnLoginView) {
        btnLoginView.addEventListener('click', () => {
            authTitle.innerText = 'Iniciar Sesión';
            authInputs.classList.remove('hidden');
            if (btnSubmit) btnSubmit.classList.remove('hidden');
        });
    }

    if (btnRegisterView) {
        btnRegisterView.addEventListener('click', () => {
            authTitle.innerText = 'Registrarse';
            authInputs.classList.remove('hidden');
            if (btnSubmit) btnSubmit.classList.remove('hidden');
        });
    }

    // ── EL OJITO (toggle password) ──
    if (togglePassword && passwordField) {
        togglePassword.addEventListener('click', function () {
            const isPassword = passwordField.getAttribute('type') === 'password';
            passwordField.setAttribute('type', isPassword ? 'text' : 'password');
            this.src = isPassword ? 'img/eye__on.svg' : 'img/eye__off.svg';
        });
    }

});
