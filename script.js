// ============================================
// ULTRA PREMIUM PHOTOGRAPHY WEBSITE
// JavaScript avec animations avancées
// ============================================

console.log('%c✨ Ja\'Photographie - Ultra Premium Design', 'font-size: 24px; font-weight: bold; color: #c9a870; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);');
console.log('%c🎨 Designed with excellence', 'font-size: 14px; color: #8b7355;');

// ============================================
// PRELOADER WITH TIMEOUT FALLBACK
// ============================================
let preloaderRemoved = false;

const removePreloader = () => {
    if (preloaderRemoved) return;
    preloaderRemoved = true;
    
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.remove();
            try {
                initAOS();
            } catch (e) {
                console.log('AOS init skipped');
            }
        }, 400);
    }
};

window.addEventListener('load', () => {
    setTimeout(removePreloader, 600);
});

// Fallback forcé après 2 secondes max
setTimeout(removePreloader, 2000);

// ============================================
// CUSTOM AOS (ANIMATE ON SCROLL)
// ============================================
function initAOS() {
    try {
        const elements = document.querySelectorAll('[data-aos]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.aosDelay || 0;
                    setTimeout(() => {
                        entry.target.classList.add('aos-animate');
                    }, delay);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        elements.forEach(el => observer.observe(el));
    } catch (error) {
        console.log('AOS initialization skipped');
    }
}

// ============================================
// HAMBURGER MENU
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fermer le menu au clic sur un lien
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#!') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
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
}

// Initialiser après un court délai
setTimeout(setupSmoothScrolling, 100);

// ============================================
// STICKY NAVIGATION & ACTIVE LINKS
// ============================================
const nav = document.querySelector('nav');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrollPos = window.pageYOffset;
            
            // Sticky nav
            if (scrollPos > 100) {
                nav.classList.add('sticky');
            } else {
                nav.classList.remove('sticky');
            }
            
            // Active nav links
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollPos >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
            
            ticking = false;
        });
        
        ticking = true;
    }
});

// ============================================
// SCROLL PROGRESS BAR
// ============================================
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// ============================================
// PARALLAX EFFECTS (Optimisé)
// ============================================
const isMobile = window.innerWidth <= 768;
const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');
const heroBackground = document.querySelector('.hero-background');

// Hero Parallax (désactivé sur mobile)
if (hero && heroContent && !isMobile) {
    let parallaxTicking = false;
    
    window.addEventListener('scroll', () => {
        if (!parallaxTicking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.5;
                
                if (heroContent && scrolled < hero.offsetHeight) {
                    heroContent.style.transform = `translateY(${rate}px)`;
                    heroContent.style.opacity = 1 - (scrolled / hero.offsetHeight) * 1.5;
                }
                
                // Background parallax
                if (heroBackground) {
                    heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`;
                }
                
                parallaxTicking = false;
            });
            
            parallaxTicking = true;
        }
    });
}

// Parallax pour les sections offer (désactivé sur mobile)
if (!isMobile) {
    const offerImages = document.querySelectorAll('.offer-image');
    
    window.addEventListener('scroll', () => {
        offerImages.forEach(img => {
            const rect = img.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
                const translateY = (scrollPercent - 0.5) * 30;
                img.style.transform = `translateY(${translateY}px)`;
            }
        });
    });
}

// ============================================
// GALLERY 3D HOVER EFFECT
// ============================================
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        if (isMobile) return;
        
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = '';
    });
});

// ============================================
// TEXT REVEAL ANIMATION (Optimisé)
// ============================================
const revealElements = document.querySelectorAll('.offer-content p, .offer-content blockquote');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// PRICE PULSE ANIMATION
// ============================================
const prices = document.querySelectorAll('.price');

const priceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'shimmer 3s infinite, pulse 2s ease-out';
            priceObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

prices.forEach(price => priceObserver.observe(price));

// Ajouter l'animation pulse au CSS dynamiquement
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;
document.head.appendChild(style);

// ============================================
// LIGHTBOX PREMIUM AVEC COMPTEUR
// ============================================
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = `
    <button class="lightbox-close"></button>
    <button class="lightbox-nav lightbox-prev">‹</button>
    <button class="lightbox-nav lightbox-next">›</button>
    <div class="lightbox-content">
        <img src="" alt="">
    </div>
    <div class="lightbox-counter"></div>
`;
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector('img');
const closeBtn = lightbox.querySelector('.lightbox-close');
const prevBtn = lightbox.querySelector('.lightbox-prev');
const nextBtn = lightbox.querySelector('.lightbox-next');
const counter = lightbox.querySelector('.lightbox-counter');

let currentImageIndex = 0;
const galleryImages = Array.from(document.querySelectorAll('.gallery-item img'));

// Ajouter le curseur pointer aux images de galerie
galleryItems.forEach((item, index) => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
        currentImageIndex = index;
        showLightbox();
    });
});

function showLightbox() {
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxImg.alt = galleryImages[currentImageIndex].alt || 'Image';
    updateCounter();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateCounter() {
    counter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
}

function navigatePrev() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxImg.alt = galleryImages[currentImageIndex].alt || 'Image';
    updateCounter();
}

function navigateNext() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxImg.alt = galleryImages[currentImageIndex].alt || 'Image';
    updateCounter();
}

// Event Listeners
closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navigatePrev();
});

nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateNext();
});

// Navigation au clavier
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigatePrev();
    if (e.key === 'ArrowRight') navigateNext();
});

// Touch/Swipe support pour mobile
let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        navigateNext();
    }
    if (touchEndX > touchStartX + 50) {
        navigatePrev();
    }
}

// ============================================
// CUSTOM CURSOR (DÉSACTIVÉ)
// ============================================
// Curseur personnalisé désactivé à la demande de l'utilisateur

// ============================================
// MAGNETIC BUTTONS
// ============================================
if (!isMobile) {
    const magneticBtns = document.querySelectorAll('.btn');
    
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

// ============================================
// FORM VALIDATION
// ============================================
const form = document.querySelector('.reservation-form');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Récupérer les valeurs
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const date = document.getElementById('date').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value.trim();
        
        // Validation simple
        if (!name || !email || !phone || !date || !service) {
            alert('Veuillez remplir tous les champs obligatoires.');
            return;
        }
        
        // Validation email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Veuillez entrer une adresse e-mail valide.');
            return;
        }
        
        // Validation téléphone
        const phoneRegex = /^[0-9\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(phone)) {
            alert('Veuillez entrer un numéro de téléphone valide.');
            return;
        }
        
        // Animation de succès
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Envoyé !';
        submitBtn.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        
        setTimeout(() => {
            alert('Merci ! Votre demande de réservation a été envoyée. Nous vous confirmerons par e-mail dans les 24h.');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
        }, 1000);
    });
    
    // Animation des labels
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });
}

// ============================================
// PERFORMANCE MONITORING
// ============================================
window.addEventListener('load', () => {
    const loadTime = performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart;
    console.log(`%c⚡ Page chargée en ${loadTime}ms`, 'color: #4CAF50; font-weight: bold;');
});

// ============================================
// CONSOLE BRANDING
// ============================================
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #c9a870;');
console.log('%c✨ Site créé par noanweb', 'color: #8b7355; font-size: 12px;');
console.log('%c📷 Instagram: @noan.web', 'color: #8b7355; font-size: 12px;');
console.log('%c🌐 noanwebdesign.netlify.app', 'color: #8b7355; font-size: 12px;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #c9a870;');

