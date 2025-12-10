// JavaScript Document - Updated for ANJEEL UPRETI Portfolio

/*

TemplateMo 600 Prism Flux - Modified for ANJEEL UPRETI

https://templatemo.com/tm-600-prism-flux

*/

// Certifications data for 3D carousel
const certificationsData = [
    {
        id: 1,
        title: 'Python & Django',
        issuer: 'Broadway Infosys',
        description: 'Comprehensive training in Python programming and Django web framework development.',
        icon: '🐍',
        tech: ['Python', 'Django', 'Backend']
    },
    {
        id: 2,
        title: 'Intermediate SQL',
        issuer: 'Udemy',
        description: 'Advanced database management, query optimization, and performance tuning techniques.',
        icon: '🗄️',
        tech: ['SQL', 'Database', 'Optimization']
    },
    {
        id: 3,
        title: 'AWS Cloud Practitioner',
        issuer: 'Datacamp (CLF-C02)',
        description: 'Cloud computing fundamentals, AWS services, and cloud architecture principles.',
        icon: '☁️',
        tech: ['AWS', 'Cloud', 'Architecture']
    },
    {
        id: 4,
        title: 'Git & GitHub',
        issuer: 'Udemy',
        description: 'Version control mastery, collaboration workflows, and project management with Git.',
        icon: '📊',
        tech: ['Git', 'GitHub', 'Version Control']
    },
    {
        id: 5,
        title: 'REST API Development',
        issuer: 'Self-Taught',
        description: 'Building secure and scalable RESTful APIs with Django REST Framework.',
        icon: '🔗',
        tech: ['REST API', 'Django REST', 'API Design']
    },
    {
        id: 6,
        title: 'Odoo Development',
        issuer: 'Professional Experience',
        description: 'Custom module development and ERP system customization with Odoo framework.',
        icon: '🏢',
        tech: ['Odoo', 'ERP', 'Python']
    },
    {
        id: 7,
        title: 'Web Security',
        issuer: 'Professional Experience',
        description: 'Implementing security best practices and authentication systems.',
        icon: '🔒',
        tech: ['Security', 'OAuth', 'Authentication']
    }
];

// Skills data from CV
const skillsData = [
    // Programming Languages
    { name: 'Python', icon: '🐍', level: 95, category: 'languages' },
    { name: 'JavaScript', icon: '📜', level: 75, category: 'languages' },
    { name: 'PHP', icon: '🐘', level: 70, category: 'languages' },
    { name: 'SQL', icon: '💾', level: 90, category: 'languages' },
    
    // Backend Frameworks
    { name: 'Django', icon: '⚡', level: 90, category: 'backend' },
    { name: 'Django REST', icon: '🔄', level: 88, category: 'backend' },
    { name: 'Odoo', icon: '🏢', level: 85, category: 'backend' },
    { name: 'Celery', icon: '🎯', level: 80, category: 'backend' },
    { name: 'SQLAlchemy', icon: '🔧', level: 85, category: 'backend' },
    
    // Databases
    { name: 'PostgreSQL', icon: '🐘', level: 88, category: 'database' },
    { name: 'MySQL', icon: '🗃️', level: 85, category: 'database' },
    { name: 'SQLite', icon: '💾', level: 90, category: 'database' },
    
    // Tools & DevOps
    { name: 'Git', icon: '📚', level: 90, category: 'tools' },
    { name: 'Docker', icon: '🐳', level: 80, category: 'tools' },
    { name: 'AWS', icon: '☁️', level: 75, category: 'tools' },
    { name: 'Postman', icon: '📮', level: 85, category: 'tools' },
    { name: 'REST APIs', icon: '🔗', level: 92, category: 'tools' },
    
    // Libraries
    { name: 'Pandas', icon: '📊', level: 82, category: 'backend' },
    { name: 'NumPy', icon: '🔢', level: 80, category: 'backend' },
    { name: 'Matplotlib', icon: '📈', level: 78, category: 'backend' }
];

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const header = document.getElementById('header');
    if (section) {
        const headerHeight = header.offsetHeight;
        const targetPosition = section.offsetTop - headerHeight;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Initialize particles for philosophy section
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random horizontal position
        particle.style.left = Math.random() * 100 + '%';
        
        // Start particles at random vertical positions throughout the section
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay for natural movement
        particle.style.animationDelay = Math.random() * 20 + 's';
        
        // Random animation duration for variety
        particle.style.animationDuration = (18 + Math.random() * 8) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize carousel with certifications
let currentIndex = 0;
const carousel = document.getElementById('carousel');
const indicatorsContainer = document.getElementById('indicators');

function createCarouselItem(data, index) {
    const item = document.createElement('div');
    item.className = 'carousel-item';
    item.dataset.index = index;
    
    const techBadges = data.tech.map(tech => 
        `<span class="tech-badge">${tech}</span>`
    ).join('');
    
    item.innerHTML = `
        <div class="card">
            <div class="card-number">0${data.id}</div>
            <div class="cert-icon">${data.icon}</div>
            <h3 class="card-title">${data.title}</h3>
            <p class="card-issuer">${data.issuer}</p>
            <p class="card-description">${data.description}</p>
            <div class="card-tech">${techBadges}</div>
        </div>
    `;
    
    return item;
}

function initCarousel() {
    // Create carousel items
    certificationsData.forEach((data, index) => {
        const item = createCarouselItem(data, index);
        carousel.appendChild(item);
        
        // Create indicator
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (index === 0) indicator.classList.add('active');
        indicator.dataset.index = index;
        indicator.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(indicator);
    });
    
    updateCarousel();
}

function updateCarousel() {
    const items = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');
    const totalItems = items.length;
    const isMobile = window.innerWidth <= 768;
    const isTablet = window.innerWidth <= 1024;
    
    items.forEach((item, index) => {
        // Calculate relative position
        let offset = index - currentIndex;
        
        // Wrap around for continuous rotation
        if (offset > totalItems / 2) {
            offset -= totalItems;
        } else if (offset < -totalItems / 2) {
            offset += totalItems;
        }
        
        const absOffset = Math.abs(offset);
        const sign = offset < 0 ? -1 : 1;
        
        // Reset transform
        item.style.transform = '';
        item.style.opacity = '';
        item.style.zIndex = '';
        item.style.transition = 'all 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)';
        
        // Adjust spacing based on screen size
        let spacing1 = 400;
        let spacing2 = 600;
        let spacing3 = 750;
        
        if (isMobile) {
            spacing1 = 280;
            spacing2 = 420;
            spacing3 = 550;
        } else if (isTablet) {
            spacing1 = 340;
            spacing2 = 520;
            spacing3 = 650;
        }
        
        if (absOffset === 0) {
            // Center item
            item.style.transform = 'translate(-50%, -50%) translateZ(0) scale(1)';
            item.style.opacity = '1';
            item.style.zIndex = '10';
        } else if (absOffset === 1) {
            // Side items
            const translateX = sign * spacing1;
            const rotation = isMobile ? 25 : 30;
            const scale = isMobile ? 0.88 : 0.85;
            item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(-200px) rotateY(${-sign * rotation}deg) scale(${scale})`;
            item.style.opacity = '0.8';
            item.style.zIndex = '5';
        } else if (absOffset === 2) {
            // Further side items
            const translateX = sign * spacing2;
            const rotation = isMobile ? 35 : 40;
            const scale = isMobile ? 0.75 : 0.7;
            item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(-350px) rotateY(${-sign * rotation}deg) scale(${scale})`;
            item.style.opacity = '0.5';
            item.style.zIndex = '3';
        } else if (absOffset === 3) {
            // Even further items
            const translateX = sign * spacing3;
            const rotation = isMobile ? 40 : 45;
            const scale = isMobile ? 0.65 : 0.6;
            item.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(-450px) rotateY(${-sign * rotation}deg) scale(${scale})`;
            item.style.opacity = '0.3';
            item.style.zIndex = '2';
        } else {
            // Hidden items (behind)
            item.style.transform = 'translate(-50%, -50%) translateZ(-500px) scale(0.5)';
            item.style.opacity = '0';
            item.style.zIndex = '1';
        }
    });
    
    // Update indicators
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentIndex);
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % certificationsData.length;
    updateCarousel();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + certificationsData.length) % certificationsData.length;
    updateCarousel();
}

function goToSlide(index) {
    currentIndex = index;
    updateCarousel();
}

// Initialize hexagonal skills grid
function initSkillsGrid() {
    const skillsGrid = document.getElementById('skillsGrid');
    const categoryTabs = document.querySelectorAll('.category-tab');
    
    function displaySkills(category = 'all') {
        skillsGrid.innerHTML = '';
        
        const filteredSkills = category === 'all' 
            ? skillsData 
            : skillsData.filter(skill => skill.category === category);
        
        filteredSkills.forEach((skill, index) => {
            const hexagon = document.createElement('div');
            hexagon.className = 'skill-hexagon';
            hexagon.dataset.category = skill.category;
            hexagon.style.animationDelay = `${index * 0.1}s`;
            
            hexagon.innerHTML = `
                <div class="hexagon-inner">
                    <div class="hexagon-content">
                        <div class="skill-icon-hex">${skill.icon}</div>
                        <div class="skill-name-hex">${skill.name}</div>
                        <div class="skill-level">
                            <div class="skill-level-fill" style="width: ${skill.level}%"></div>
                        </div>
                        <div class="skill-percentage-hex">${skill.level}%</div>
                    </div>
                </div>
            `;
            
            skillsGrid.appendChild(hexagon);
        });
    }
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            displaySkills(tab.dataset.category);
        });
    });
    
    displaySkills();
}

// Event listeners
document.getElementById('nextBtn').addEventListener('click', nextSlide);
document.getElementById('prevBtn').addEventListener('click', prevSlide);

// Auto-rotate carousel
let carouselInterval = setInterval(nextSlide, 5000);

// Pause carousel on hover
carousel.addEventListener('mouseenter', () => clearInterval(carouselInterval));
carousel.addEventListener('mouseleave', () => {
    clearInterval(carouselInterval);
    carouselInterval = setInterval(nextSlide, 5000);
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});

// Update carousel on window resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        updateCarousel();
    }, 250);
});

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    initCarousel();
    initSkillsGrid();
    initParticles();

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Header scroll effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scrolling and active navigation
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Update active navigation on scroll
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const href = link.getAttribute('href').substring(1);
                    if (href === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // Animated counter for stats
    function animateCounter(element) {
        const target = parseInt(element.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const counter = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target;
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Loading screen
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loader = document.getElementById('loader');
            loader.classList.add('hidden');
            
            // Initialize animations
            const heroElements = document.querySelectorAll('.hero-subtitle, .hero-description, .hero-tags, .hero-contact, .hero-stats');
            heroElements.forEach((el, index) => {
                el.style.animationDelay = `${index * 0.3}s`;
            });
        }, 1500);
    });

    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero-header');
        if (parallax) {
            parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Form submission
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Show success message
        alert(`Thank you ${data.name}! Your message has been sent successfully. I'll respond within 24 hours.`);
        
        // Reset form
        contactForm.reset();
    });

    // Initialize tag animations
    const tags = document.querySelectorAll('.hero-tag');
    tags.forEach((tag, index) => {
        tag.style.setProperty('--i', index);
    });
});