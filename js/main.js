document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const destino = this.getAttribute('href');
            const target = destino === '#' ? document.body : document.querySelector(destino);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.nombre || !data.email || !data.asunto || !data.mensaje) {
                alert('Por favor, completa todos los campos obligatorios.');
                return;
            }
            
            if (!data.privacy) {
                alert('Debes aceptar la política de privacidad.');
                return;
            }
            
            // La web no guarda la consulta: prepara el mensaje en el correo o WhatsApp del visitante.
            const asuntoTexto = contactForm.querySelector('#asunto').selectedOptions[0].textContent;
            const texto = [
                'Nombre: ' + data.nombre,
                'Correo: ' + data.email,
                'Teléfono: ' + (data.telefono || 'no indicado'),
                'Tipo de consulta: ' + asuntoTexto,
                '',
                data.mensaje
            ].join('\r\n');
            const estado = contactForm.querySelector('.form-hint');
            const porWhatsApp = e.submitter && e.submitter.value === 'whatsapp';

            if (porWhatsApp) {
                window.open('https://wa.me/34669219759?text=' + encodeURIComponent(texto), '_blank', 'noopener');
                estado.textContent = 'Falta un paso: pulsa enviar en WhatsApp. Si no se ha abierto, escribe al +34 669 219 759.';
            } else {
                window.location.href = 'mailto:miletradofav@gmail.com?subject=' +
                    encodeURIComponent('Consulta web: ' + asuntoTexto) + '&body=' + encodeURIComponent(texto);
                estado.textContent = 'Falta un paso: pulsa enviar en tu correo. Si no se ha abierto, escribe a miletradofav@gmail.com o llama al +34 669 219 759.';
            }
        });
    }
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe service cards and features
    document.querySelectorAll('.service-card, .feature').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
