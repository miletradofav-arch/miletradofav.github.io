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
            const target = document.querySelector(this.getAttribute('href'));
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
    
    // Formulario de contacto: guarda la consulta en la bandeja del despacho (Supabase, servidores en Irlanda).
    // La clave es pública por diseño: la tabla solo permite AÑADIR consultas, nunca leerlas.
    const BANDEJA_URL = 'https://mlgxlcjtiwqodmqafjao.supabase.co/rest/v1/consultas_web';
    const BANDEJA_CLAVE = 'sb_publishable_ZvPlm05FidI8zWrcIickxg_KVNIbYf9';

    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        const estado = contactForm.querySelector('.form-status');
        const boton = contactForm.querySelector('button[type="submit"]');

        const avisar = (tipo, texto) => {
            estado.className = 'form-status ' + tipo;
            estado.textContent = texto;
        };

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const data = Object.fromEntries(new FormData(contactForm));

            // Campo trampa: si un robot lo rellena, se finge el envío y no se guarda nada.
            if (data.web) {
                avisar('ok', 'Gracias. Hemos recibido tu consulta.');
                contactForm.reset();
                return;
            }

            if (!data.nombre || !data.email || !data.asunto || !data.mensaje) {
                avisar('error', 'Por favor, completa todos los campos obligatorios.');
                return;
            }
            if (!contactForm.querySelector('#email').checkValidity()) {
                avisar('error', 'Revisa el correo electrónico: parece incompleto.');
                return;
            }
            if (!data.privacy) {
                avisar('error', 'Para enviar la consulta debes aceptar la política de privacidad.');
                return;
            }

            boton.disabled = true;
            boton.textContent = 'Enviando…';

            try {
                const respuesta = await fetch(BANDEJA_URL, {
                    method: 'POST',
                    headers: {
                        'apikey': BANDEJA_CLAVE,
                        'Content-Type': 'application/json',
                        'Prefer': 'return=minimal'
                    },
                    body: JSON.stringify({
                        nombre: data.nombre.trim(),
                        email: data.email.trim(),
                        telefono: (data.telefono || '').trim() || null,
                        asunto: data.asunto,
                        mensaje: data.mensaje.trim(),
                        acepta_privacidad: true,
                        pagina: window.location.pathname
                    })
                });
                if (!respuesta.ok) throw new Error('HTTP ' + respuesta.status);
                avisar('ok', 'Gracias. Hemos recibido tu consulta y te responderemos lo antes posible.');
                contactForm.reset();
            } catch (err) {
                avisar('error', 'No hemos podido enviar la consulta. Escríbenos a miletradofav@gmail.com o llama al +34 669 219 759.');
            } finally {
                boton.disabled = false;
                boton.textContent = 'Enviar Consulta';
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
