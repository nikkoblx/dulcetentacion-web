document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú Hamburguesa Responsive
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 2. Animaciones al hacer scroll
    const scrollElements = document.querySelectorAll('.animate-on-scroll');

    const elementInView = (el, dividend = 1.15) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.15)) {
                el.classList.add('is-visible');
            }
        });
    };

    handleScrollAnimation();
    window.addEventListener('scroll', handleScrollAnimation);

    // 3. Formulario de Contacto con redirección a WhatsApp
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const motivo = document.getElementById('motivo').value;
            const mensaje = document.getElementById('mensaje').value.trim();

            const textoWhatsApp = `Hola *Dulce Tentación*, soy *${nombre}* (${telefono}).%0A*Motivo:* ${motivo}%0A*Detalle:* ${mensaje}`;
            const url = `https://wa.me/51912339775?text=${textoWhatsApp}`;
            window.open(url, '_blank');
        });
    }
});
