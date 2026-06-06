/* ==========================================================================
   ARYANSHI TOURS & TRAVELS - INTERACTIVE JAVASCRIPT
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. MOBILE NAVIGATION TOGGLE
   -------------------------------------------------------------------------- */
const mobileToggle = document.getElementById('btn-mobile-toggle');
const navbar = document.getElementById('app-navbar');
const navLinks = document.querySelectorAll('.nav-link');

function toggleMobileMenu() {
    mobileToggle.classList.toggle('active');
    navbar.classList.toggle('active');
    document.body.style.overflow = navbar.classList.contains('active') ? 'hidden' : '';
}

function closeMobileMenu() {
    mobileToggle.classList.remove('active');
    navbar.classList.remove('active');
    document.body.style.overflow = '';
}

if (mobileToggle) {
    mobileToggle.addEventListener('click', toggleMobileMenu);
}

// Close menu when any nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (navbar && navbar.classList.contains('active')) {
        if (!navbar.contains(e.target) && !mobileToggle.contains(e.target)) {
            closeMobileMenu();
        }
    }
});

/* --------------------------------------------------------------------------
   2. STICKY HEADER ON SCROLL
   -------------------------------------------------------------------------- */
const header = document.getElementById('app-header');

function handleHeaderScroll() {
    if (window.scrollY > 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });

/* --------------------------------------------------------------------------
   3. ACTIVE NAV LINK ON SCROLL (Intersection Observer)
   -------------------------------------------------------------------------- */
const sections = document.querySelectorAll('section[id]');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
}, {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
});

sections.forEach(section => navObserver.observe(section));

/* --------------------------------------------------------------------------
   4. SMOOTH SCROLLING FOR ANCHOR LINKS
   -------------------------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerOffset = 90;
            const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

/* --------------------------------------------------------------------------
   5. SCROLL-REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
const revealElements = document.querySelectorAll(
    '.service-card, .fleet-card, .destination-card, .why-card, .testimonial-card, .about-grid, .stats-strip, .safety-wrapper'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Staggered delay for grid items
            const delay = (entry.target.getAttribute('data-reveal-index') || 0) * 80;
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, delay);
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.08
});

// Prepare elements for reveal
revealElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)';
    el.setAttribute('data-reveal-index', index % 4);
    revealObserver.observe(el);
});

/* --------------------------------------------------------------------------
   6. ENQUIRY FORM - Pre-select Service from Service Cards
   -------------------------------------------------------------------------- */
window.preselectService = function(serviceValue) {
    const serviceSelect = document.getElementById('select-service');
    if (serviceSelect) {
        serviceSelect.value = serviceValue;
    }
    // Scroll to form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        const headerOffset = 90;
        const top = contactSection.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
};

/* --------------------------------------------------------------------------
   7. ENQUIRY FORM - Pre-select Vehicle from Fleet Cards
   -------------------------------------------------------------------------- */
window.preselectVehicle = function(vehicleValue) {
    const vehicleSelect = document.getElementById('select-vehicle');
    if (vehicleSelect) {
        vehicleSelect.value = vehicleValue;
    }
    // Scroll to form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        const headerOffset = 90;
        const top = contactSection.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
};

/* --------------------------------------------------------------------------
   8. ENQUIRY FORM VALIDATION & SUBMISSION
   -------------------------------------------------------------------------- */
const enquiryForm = document.getElementById('enquiry-form');
const formStatus = document.getElementById('form-status-message');
const submitBtn = document.getElementById('btn-submit-form');
const whatsappBtn = document.getElementById('btn-submit-wa');

// Validation helpers
function getFormData() {
    return {
        name: document.getElementById('input-name').value.trim(),
        phone: document.getElementById('input-phone').value.trim(),
        email: document.getElementById('input-email').value.trim(),
        date: document.getElementById('input-date').value,
        vehicle: document.getElementById('select-vehicle').value,
        service: document.getElementById('select-service').value,
        message: document.getElementById('textarea-message').value.trim(),
    };
}

function validateForm(data) {
    let isValid = true;

    // Name
    const nameGroup = document.getElementById('input-name').closest('.form-group');
    if (!data.name || data.name.length < 2) {
        nameGroup.classList.add('has-error');
        isValid = false;
    } else {
        nameGroup.classList.remove('has-error');
    }

    // Phone
    const phoneGroup = document.getElementById('input-phone').closest('.form-group');
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(data.phone)) {
        phoneGroup.classList.add('has-error');
        isValid = false;
    } else {
        phoneGroup.classList.remove('has-error');
    }

    // Email (optional but validate format if filled)
    const emailGroup = document.getElementById('input-email').closest('.form-group');
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        emailGroup.classList.add('has-error');
        isValid = false;
    } else {
        emailGroup.classList.remove('has-error');
    }

    // Service (required)
    const serviceGroup = document.getElementById('select-service').closest('.form-group');
    if (!data.service) {
        serviceGroup.classList.add('has-error');
        isValid = false;
    } else {
        serviceGroup.classList.remove('has-error');
    }

    return isValid;
}

// Real-time validation on input
['input-name', 'input-phone', 'input-email', 'select-service'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('input', () => {
            el.closest('.form-group').classList.remove('has-error');
        });
    }
});

// Build WhatsApp message from form data
function buildWhatsAppMessage(data) {
    const vehicleLabels = {
        sedan: 'Maruti Suzuki Dzire (Sedan)',
        suv: 'Maruti Suzuki Ertiga (SUV)',
        tempo: 'Force Tempo Traveller',
        bus: 'Mini Bus / Luxury Bus',
        other: 'Budget / Other Vehicles',
        '': 'Not specified'
    };
    const serviceLabels = {
        car_bus_rental: 'Car & Bus Rental Services',
        tour_packages: 'Tour Packages',
        pilgrimage: 'Pilgrimage & Religious Tours',
        corporate: 'Corporate & Business Travel',
        assistance: 'Sightseeing & Travel Assistance',
        '': 'Not specified'
    };

    let msg = `🙏 *New Enquiry - Aryanshi Tours & Travels*\n\n`;
    msg += `👤 *Name:* ${data.name}\n`;
    msg += `📞 *Phone:* ${data.phone}\n`;
    if (data.email) msg += `📧 *Email:* ${data.email}\n`;
    if (data.date) msg += `📅 *Travel Date:* ${new Date(data.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}\n`;
    msg += `🚗 *Vehicle:* ${vehicleLabels[data.vehicle] || data.vehicle || 'Not specified'}\n`;
    msg += `🧳 *Service:* ${serviceLabels[data.service] || data.service || 'Not specified'}\n`;
    if (data.message) msg += `\n📝 *Message:*\n${data.message}`;
    msg += `\n\n_Sent from Aryanshi Travels Website_`;

    return encodeURIComponent(msg);
}

// Form submit – show inline success state
if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = getFormData();

        if (!validateForm(data)) {
            showStatus('error', '⚠️ Please fill in all required fields correctly.');
            return;
        }

        // Simulate sending (In production this would call a backend/email API)
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Request';
            showStatus('success', '✅ Enquiry submitted! Our team will contact you within a few hours. You can also reach us directly on WhatsApp for instant help.');
            enquiryForm.reset();
            document.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));

            // Auto-open WhatsApp with the message for immediate follow-up
            setTimeout(() => {
                const msg = buildWhatsAppMessage(data);
                window.open(`https://wa.me/918329110419?text=${msg}`, '_blank');
            }, 500);
        }, 1500);
    });
}

// WhatsApp Direct Button
if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
        const data = getFormData();

        if (!data.name && !data.phone) {
            // Pre-fill with generic message
            window.open('https://wa.me/message/ZFOSVJCVFVAAM1', '_blank');
            return;
        }

        if (!validateForm(data)) {
            showStatus('error', '⚠️ Please fill in required fields (Name & Phone) before sending via WhatsApp.');
            return;
        }

        const msg = buildWhatsAppMessage(data);
        window.open(`https://wa.me/918329110419?text=${msg}`, '_blank');
    });
}

function showStatus(type, text) {
    formStatus.className = `form-status ${type}`;
    formStatus.innerHTML = text;
    formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* --------------------------------------------------------------------------
   9. FLOATING BUTTONS VISIBILITY ON SCROLL
   -------------------------------------------------------------------------- */
const floatingActions = document.getElementById('floating-actions-container');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        floatingActions.style.opacity = '1';
        floatingActions.style.visibility = 'visible';
    } else {
        floatingActions.style.opacity = '0';
        floatingActions.style.visibility = 'hidden';
    }
}, { passive: true });

// Initially hide floating buttons, show after scroll
if (floatingActions) {
    floatingActions.style.opacity = '0';
    floatingActions.style.visibility = 'hidden';
    floatingActions.style.transition = 'opacity 0.4s ease, visibility 0.4s ease';
}

/* --------------------------------------------------------------------------
   10. CURRENT YEAR IN COPYRIGHT (Future-proofing)
   -------------------------------------------------------------------------- */
const copyrightText = document.querySelector('.footer-bottom p');
if (copyrightText) {
    copyrightText.innerHTML = copyrightText.innerHTML.replace('2026', new Date().getFullYear());
}

/* --------------------------------------------------------------------------
   11. INPUT DATE - Set minimum date to today
   -------------------------------------------------------------------------- */
const dateInput = document.getElementById('input-date');
if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
}

/* --------------------------------------------------------------------------
   12. COUNTER ANIMATION ON STATS STRIP (Number count-up)
   -------------------------------------------------------------------------- */
// No count-up needed as stats are text-based (100%, Safe, Best, Expert)
// But we add a visual effect when stats strip comes into view:
const statsStrip = document.querySelector('.stats-strip');
if (statsStrip) {
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            document.querySelectorAll('.stat-card').forEach((card, i) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, i * 120);
            });
            statsObserver.unobserve(statsStrip);
        }
    }, { threshold: 0.3 });

    document.querySelectorAll('.stat-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    statsObserver.observe(statsStrip);
}

/* --------------------------------------------------------------------------
   13. INITIALIZE
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌿 Aryanshi Tours & Travels – Website Loaded. Jai Shree Krishna!');
});
