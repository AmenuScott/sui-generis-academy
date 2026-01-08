// ============================================
// Navigation Menu Toggle
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// Admission Form Handling
// ============================================

const admissionForm = document.getElementById('admissionForm');
if (admissionForm) {
    admissionForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        const data = {
            parentName: formData.get('parentName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            childName: formData.get('childName'),
            childAge: formData.get('childAge'),
            classLevel: formData.get('classLevel'),
            message: formData.get('message')
        };

        // Here you would typically send this to a backend
        // For now, we'll just show a success message
        console.log('Admission Inquiry Submitted:', data);

        // Show success message
        const messageDiv = document.getElementById('formMessage');
        messageDiv.className = 'form-message success';
        messageDiv.textContent = `Thank you, ${data.parentName}! Your inquiry has been submitted successfully. We'll contact you shortly at ${data.email}.`;

        // Reset form
        admissionForm.reset();

        // Clear message after 5 seconds
        setTimeout(() => {
            messageDiv.className = 'form-message';
            messageDiv.textContent = '';
        }, 5000);
    });
}

// ============================================
// Contact Form Handling
// ============================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            subscribe: formData.get('subscribe')
        };

        // Here you would typically send this to a backend
        console.log('Contact Form Submitted:', data);

        // Show success message
        const messageDiv = document.getElementById('contactMessage');
        messageDiv.className = 'form-message success';
        messageDiv.textContent = `Thank you, ${data.name}! Your message has been received. We'll get back to you within 24 hours.`;

        // Reset form
        contactForm.reset();

        // Clear message after 5 seconds
        setTimeout(() => {
            messageDiv.className = 'form-message';
            messageDiv.textContent = '';
        }, 5000);
    });
}

// ============================================
// FAQ Accordion
// ============================================

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');

        // Close all other FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        // Toggle current FAQ item
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ============================================
// Smooth Scroll for Internal Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Active Navigation Link
// ============================================

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Call on page load
document.addEventListener('DOMContentLoaded', setActiveNavLink);

// ============================================
// Scroll Animation - Add animation class on scroll
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.info-card, .activity-card, .event-card, .class-detail-card, .step-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// ============================================
// Form Validation
// ============================================

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (input.value.trim() === '') {
            input.style.borderColor = '#ef4444';
            isValid = false;
        } else {
            input.style.borderColor = '#e5e7eb';
        }

        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.style.borderColor = '#ef4444';
                isValid = false;
            }
        }
    });

    return isValid;
}

// Add validation on form input
document.querySelectorAll('form').forEach(form => {
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('change', () => {
            if (input.value.trim() !== '') {
                input.style.borderColor = '#e5e7eb';
            }
        });
    });
});

// ============================================
// Mobile Menu Close on Escape Key
// ============================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu) {
        navMenu.classList.remove('active');
    }
});

// ============================================
// Page Load Animations
// ============================================

window.addEventListener('load', () => {
    // Add a small animation to hero section
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.animation = 'fadeInDown 0.8s ease';
    }
});

// Add keyframe animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInDown {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Responsive Check
// ============================================

function handleResponsive() {
    const isMobile = window.innerWidth <= 768;
    
    if (!isMobile && navMenu) {
        navMenu.classList.remove('active');
    }
}

window.addEventListener('resize', handleResponsive);

console.log('Sui Generis Academy website loaded successfully!');

// ============================================
// Parent Portal Login
// ============================================

const parentLoginForm = document.getElementById('parentLoginForm');
if (parentLoginForm) {
    parentLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('parentEmail').value;
        const password = document.getElementById('parentPassword').value;

        // Simple validation
        if (email && password) {
            const messageDiv = document.getElementById('parentLoginMessage');
            messageDiv.className = 'form-message success';
            messageDiv.textContent = `Welcome back! Login successful. Redirecting to your dashboard...`;

            setTimeout(() => {
                // In a real application, this would redirect to the actual portal
                messageDiv.textContent = 'Note: This is a demo. In production, you would be redirected to your personalized dashboard.';
            }, 2000);

            parentLoginForm.reset();
        }
    });
}

// ============================================
// File Download Handler
// ============================================

function downloadFile(event, filename) {
    event.preventDefault();
    
    // In a real application, this would trigger actual file downloads
    // For demo purposes, we'll show a message
    const message = document.createElement('div');
    message.className = 'form-message success';
    message.textContent = `Download started: ${filename}`;
    message.style.position = 'fixed';
    message.style.top = '20px';
    message.style.right = '20px';
    message.style.zIndex = '9999';
    message.style.width = '300px';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 3000);
}

// ============================================
// Blog Subscribe Form
// ============================================

const blogSubscribeForm = document.getElementById('blogSubscribeForm');
if (blogSubscribeForm) {
    blogSubscribeForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = this.querySelector('input[type="email"]').value;
        
        if (email) {
            const successDiv = document.createElement('div');
            successDiv.className = 'form-message success';
            successDiv.textContent = `Thank you for subscribing! Check your email at ${email} for confirmation.`;
            successDiv.style.marginTop = '1rem';
            
            this.parentElement.appendChild(successDiv);
            this.reset();

            setTimeout(() => {
                successDiv.remove();
            }, 5000);
        }
    });
}

// ============================================
// Blog Post Filter
// ============================================

function filterPosts(category) {
    const posts = document.querySelectorAll('.blog-post');
    
    posts.forEach(post => {
        const postCategory = post.querySelector('.blog-category').textContent;
        
        if (category === 'all') {
            post.style.display = 'block';
            post.style.animation = 'fadeInUp 0.5s ease';
        } else if (postCategory === category) {
            post.style.display = 'block';
            post.style.animation = 'fadeInUp 0.5s ease';
        } else {
            post.style.display = 'none';
        }
    });
}
