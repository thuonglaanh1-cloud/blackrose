// ==================== MOBILE NAVIGATION ====================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ==================== HEADER SCROLL ====================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.9)';
    }
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href.length <= 1) return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    });
});

// ==================== ACTIVE NAV LINK ====================
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// ==================== SCROLL REVEAL ANIMATION ====================
const scrollRevealOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const scrollRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('revealed')) {
            console.log('🎬 Triggering animation for:', entry.target.classList.value);

            // Use requestAnimationFrame to ensure initial state is painted
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    entry.target.classList.add('revealed');
                    console.log('✅ Revealed on scroll:', entry.target.classList.value);
                });
            });

            // Add stagger animation to child elements
            const staggerChildren = entry.target.querySelectorAll('.stagger-item');
            staggerChildren.forEach((child, index) => {
                setTimeout(() => {
                    child.classList.add('revealed');
                }, 150 + (index * 100));
            });

            // Unobserve after revealing for better performance
            scrollRevealObserver.unobserve(entry.target);
        }
    });
}, scrollRevealOptions);

// Elements to animate on scroll
const animateOnScroll = [
    // Sections
    '.hero-section',
    '.lab-section',
    '.test-trade-section',
    '.features-section',
    '.testimonials-section',
    '.teams-section',
    '.pricing-section',
    '.partners-section',
    '.faq-section',
    '.final-cta-section',
    '.newsletter-section',

    // Cards and items
    '.lab-card',
    '.feature-card',
    '.testimonial-card',
    '.team-member',
    '.pricing-card',
    '.faq-item',
    '.faq-header',
    '.faq-question',
    '.partner-logo',

    // Blog elements
    '.blog-hero',
    '.blog-card',
    '.blog-detail-content',
    '.featured-blogs',
    '.blog-cta',

    // Text elements
    '.lab-header',
    '.hero-content',
    '.hero-title',
    '.hero-subtitle',
    '.section-header',
    '.section-label',
    '.section-title',
    '.section-description',
    '.cta-content',
    '.cta-title',
    '.newsletter-content',
    '.pricing-header',

    // Radar and special elements
    '.radar-component',
    '.globe-container',
    '.floating-avatar',

    // Containers
    '.ecosystem-container',
    '.pricing-tabs',
    '.pricing-grid'
];

// Initialize animations when DOM is ready
function initScrollAnimations() {
    console.log('Initializing scroll animations...');

    const viewportHeight = window.innerHeight;

    // Observe all elements
    animateOnScroll.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        console.log(`Found ${elements.length} elements for ${selector}`);

        elements.forEach(element => {
            // Check if element is already in viewport
            const rect = element.getBoundingClientRect();
            const isInViewport = rect.top < viewportHeight && rect.bottom > 0;

            // Add initial animation class based on element type
            if (!element.classList.contains('scroll-animate')) {
                element.classList.add('scroll-animate');

                // Assign different animation types to different elements
                if (element.classList.contains('feature-card') ||
                    element.classList.contains('pricing-card') ||
                    element.classList.contains('blog-card')) {
                    element.classList.add('animate-fade-up');
                } else if (element.classList.contains('testimonial-card') ||
                           element.classList.contains('team-member')) {
                    element.classList.add('animate-scale');
                } else if (element.classList.contains('faq-item') ||
                           element.classList.contains('faq-question')) {
                    element.classList.add('animate-fade-left');
                } else if (element.classList.contains('partner-logo') ||
                           element.classList.contains('floating-avatar')) {
                    element.classList.add('animate-scale');
                } else {
                    element.classList.add('animate-fade-up');
                }
            }

            // Only auto-reveal hero section elements (very top of page)
            // Everything else needs to be scrolled into view
            const isHeroElement = element.closest('.hero-section') !== null;

            if (isHeroElement && rect.top < viewportHeight * 0.3) {
                // Hero elements: reveal with animation after paint
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        element.classList.add('revealed');
                        console.log('⚡ Auto-revealed (hero):', selector);
                    });
                });
            } else {
                // All other elements: observe and reveal on scroll
                scrollRevealObserver.observe(element);
                console.log('👀 Observing:', selector);
            }
        });
    });
}

// Run after DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
} else {
    initScrollAnimations();
}

// ==================== ROTATING TEXT ANIMATION (TYPEWRITER EFFECT) ====================
const rotatingText = document.getElementById('rotating-text');
if (rotatingText) {
    const words = ['Precision', 'Performance', 'Edge'];
    let currentIndex = 0;
    let isDeleting = false;
    let currentText = '';
    let charIndex = 0;

    function typeWriter() {
        const currentWord = words[currentIndex];

        if (isDeleting) {
            // Delete characters
            currentText = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Type characters
            currentText = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        rotatingText.textContent = currentText;

        let typeSpeed = 100;

        if (isDeleting) {
            typeSpeed = 50; // Faster when deleting
        }

        // Check if word is complete
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at end of word
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Move to next word
            isDeleting = false;
            currentIndex = (currentIndex + 1) % words.length;
            typeSpeed = 500; // Pause before typing next word
        }

        setTimeout(typeWriter, typeSpeed);
    }

    // Start the animation
    typeWriter();
}

// ==================== PRICING TABS ====================
const pricingTabs = document.querySelectorAll('.pricing-tab');
const priceAmounts = document.querySelectorAll('.price-amount');
const pricePeriods = document.querySelectorAll('.price-period');
const priceNotes = document.querySelectorAll('.price-note');
const pricingPlanNames = document.querySelectorAll('.pricing-plan-name');
const featureTexts = document.querySelectorAll('.feature-text');
const featureItems = document.querySelectorAll('.feature-item');

if (pricingTabs.length > 0) {
    pricingTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            pricingTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            // Get the data-tab value
            const tabType = tab.getAttribute('data-tab');

            // Update prices based on selected tab
            priceAmounts.forEach(amount => {
                const newPrice = amount.getAttribute(`data-${tabType}`);
                if (newPrice) {
                    amount.textContent = newPrice;
                }
            });

            // Update periods
            pricePeriods.forEach(period => {
                const newPeriod = period.getAttribute(`data-${tabType}`);
                if (newPeriod) {
                    period.textContent = newPeriod;
                }
            });

            // Update notes
            priceNotes.forEach(note => {
                const newNote = note.getAttribute(`data-${tabType}`);
                if (newNote !== null) {
                    note.textContent = newNote;
                    note.style.display = newNote ? 'inline-block' : 'none';
                }
            });

            // Update plan names
            pricingPlanNames.forEach(name => {
                const newName = name.getAttribute(`data-${tabType}`);
                if (newName) {
                    name.textContent = newName;
                }
            });

            // Update feature texts
            featureTexts.forEach(text => {
                const newText = text.getAttribute(`data-${tabType}`);
                if (newText !== null && newText !== undefined) {
                    text.textContent = newText;
                }
            });

            // Update feature items (show/hide and active/inactive states)
            featureItems.forEach(item => {
                const classType = item.getAttribute(`data-${tabType}-class`);
                if (classType) {
                    // Remove all state classes
                    item.classList.remove('active', 'inactive');

                    if (classType === 'hide') {
                        item.style.display = 'none';
                    } else {
                        item.style.display = 'flex';
                        if (classType === 'active') {
                            item.classList.add('active');
                            const icon = item.querySelector('.feature-icon');
                            if (icon) icon.textContent = '✓';
                        } else if (classType === 'inactive') {
                            item.classList.add('inactive');
                            const icon = item.querySelector('.feature-icon');
                            if (icon) icon.textContent = '✗';
                        }
                    }
                }
            });

            // Re-apply current language translations after updating content
            if (window.langManager) {
                window.langManager.setLanguage(window.langManager.currentLang);
            }
        });
    });
}

// ==================== FAQ ACCORDION ====================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        // Toggle active class for this item only
        item.classList.toggle('active');
    });
});

// ==================== TELEGRAM SUPPORT WIDGET ====================
const telegramBtn = document.getElementById('telegram-btn');
const telegramBubble = document.getElementById('telegram-bubble');
const telegramClose = document.getElementById('telegram-close');
let bubbleTimeout;

// Show bubble on hover
if (telegramBtn) {
    telegramBtn.addEventListener('mouseenter', () => {
        clearTimeout(bubbleTimeout);
        telegramBubble.classList.add('show');
    });

    telegramBtn.addEventListener('mouseleave', () => {
        bubbleTimeout = setTimeout(() => {
            telegramBubble.classList.remove('show');
        }, 300);
    });
}

// Keep bubble open when hovering over it
if (telegramBubble) {
    telegramBubble.addEventListener('mouseenter', () => {
        clearTimeout(bubbleTimeout);
        telegramBubble.classList.add('show');
    });

    telegramBubble.addEventListener('mouseleave', () => {
        bubbleTimeout = setTimeout(() => {
            telegramBubble.classList.remove('show');
        }, 300);
    });
}

// Close bubble on close button click
if (telegramClose) {
    telegramClose.addEventListener('click', (e) => {
        e.stopPropagation();
        telegramBubble.classList.remove('show');
    });
}

// Show bubble on page load (optional)
setTimeout(() => {
    if (telegramBubble) {
        telegramBubble.classList.add('show');
        setTimeout(() => {
            telegramBubble.classList.remove('show');
        }, 3000);
    }
}, 2000);

// ==================== SALE TIMER COUNTDOWN ====================
// 30-minute countdown timer for pricing sale
const saleTimer = document.getElementById('countdown');

if (saleTimer) {
    // Check if timer is already running (stored in localStorage)
    let endTime = localStorage.getItem('saleEndTime');

    // If no timer exists or it's expired, create a new one
    if (!endTime || Date.now() >= parseInt(endTime)) {
        // Set timer for 5 minutes from now
        endTime = Date.now() + (5 * 60 * 1000);
        localStorage.setItem('saleEndTime', endTime);
    }

    function updateTimer() {
        const now = Date.now();
        const remaining = parseInt(endTime) - now;

        if (remaining <= 0) {
            saleTimer.textContent = '00:00';
            saleTimer.style.color = '#ff0000';
            // Reset timer after it expires
            localStorage.removeItem('saleEndTime');
            return;
        }

        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        saleTimer.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        // Change color when less than 5 minutes
        if (minutes < 5) {
            saleTimer.style.color = '#ff0000';
        }

        setTimeout(updateTimer, 1000);
    }

    updateTimer();
}

// ==================== FINAL CTA AVATAR ANIMATION ====================
document.addEventListener('DOMContentLoaded', function () {
    const ctaSection = document.querySelector('.final-cta-section');
    if (!ctaSection) return;

    const avatarObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                ctaSection.classList.add('avatars-expanded');
            } else {
                ctaSection.classList.remove('avatars-expanded');
            }
        });
    }, { threshold: 0.3 });

    avatarObserver.observe(ctaSection);
});

// ==================== LAB MODAL ====================
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('lab-modal');
    const overlay = document.getElementById('lab-modal-overlay');
    const closeBtn = document.getElementById('lab-modal-close');
    const ctaBtn = document.getElementById('lab-modal-cta');
    const labSection = document.getElementById('lab');
    if (!modal || !overlay || !closeBtn || !ctaBtn) return;

    const openModal = () => {
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
    };

    overlay.addEventListener('click', closeModal);
    closeBtn.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    ctaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal();
        if (labSection) {
            labSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.location.hash = '#lab';
        }
    });

    // Auto show once per session
    if (!sessionStorage.getItem('labModalShown')) {
        setTimeout(() => {
            openModal();
            sessionStorage.setItem('labModalShown', '1');
        }, 1800);
    }
});

// ==================== CONSOLE MESSAGE ====================
console.log('%cdYs? BLACK ROSE TRADING', 'font-size: 20px; font-weight: bold; color: #13e47f;');
console.log('%cAccelerate Your Edge in the Markets', 'font-size: 12px; color: rgba(255, 255, 255, 0.7);');
