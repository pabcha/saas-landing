// ===========================
// Mobile Menu Toggle
// ===========================

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// ===========================
// Smooth Scroll for Anchor Links
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// CTA Button Actions
// ===========================

const startBtn = document.getElementById('startBtn');
const demoBtn = document.getElementById('demoBtn');
const ctaBtn = document.getElementById('ctaBtn');

if (startBtn) {
    startBtn.addEventListener('click', () => {
        showNotification('¡Bienvenido! Redirigiendo a registro...');
        setTimeout(() => {
            alert('Aquí irías a la página de registro.');
        }, 1500);
    });
}

if (demoBtn) {
    demoBtn.addEventListener('click', () => {
        showNotification('Cargando demostración...');
        setTimeout(() => {
            alert('Aquí se reproduciría un video o demo interactivo.');
        }, 1500);
    });
}

if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
        showNotification('¡Excelente! Iniciando prueba gratuita...');
        setTimeout(() => {
            alert('Aquí irías a la página de prueba gratuita.');
        }, 1500);
    });
}

// ===========================
// Contact Form Handler
// ===========================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Validate form
        if (name.trim() && email.trim() && message.trim()) {
            // Show success message
            showNotification('¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.');

            // Reset form
            contactForm.reset();

            // Log form data (in a real app, this would be sent to a server)
            // eslint-disable-next-line no-console
            console.log('Form submitted:', { name, email, message });
        } else {
            showNotification('Por favor completa todos los campos.', 'error');
        }
    });
}

// ===========================
// Notification System
// ===========================

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        font-weight: 500;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;

    // Add animation
    const style = document.createElement('style');
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Add to page
    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ===========================
// Intersection Observer for Animations
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ===========================
// Scroll Animations for Elements
// ===========================

window.addEventListener('scroll', () => {
    // Add subtle parallax effect to hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.scrollY;
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// ===========================
// Pricing Card Interaction
// ===========================

document.querySelectorAll('.pricing-card .btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const planName = btn.closest('.pricing-card').querySelector('h3').textContent;
        showNotification(`Plan "${planName}" seleccionado. Redirigiendo...`);
    });
});

// ===========================
// Analytics Placeholder
// ===========================

// Development logging
// eslint-disable-next-line no-console
console.log('DataFlow Landing Page loaded successfully!');
// eslint-disable-next-line no-console
console.log('Ready for deployment or further customization.');
