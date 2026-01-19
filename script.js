// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    // --- Theme Toggle Functionality ---
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeToggle.innerHTML = currentTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Update icon
        themeToggle.innerHTML = newTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });

    // --- Mobile Navigation Toggle ---
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        // Toggle 'active' class on hamburger and nav links
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });


    // --- Smooth Scrolling for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });


    // --- Enhanced Animate elements on scroll with staggered delays ---
    const scrollAnimateElements = document.querySelectorAll('.section, .service-card, .portfolio-item, .timeline-item, .stat-card, .contact-item, .skill-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If the element is intersecting the viewport, add the 'visible' class
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Add staggered animation for elements in the same section
                const parentContainer = entry.target.parentElement;
                const siblings = Array.from(parentContainer.children).filter(child =>
                    child.classList.contains('service-card') ||
                    child.classList.contains('portfolio-item') ||
                    child.classList.contains('timeline-item') ||
                    child.classList.contains('stat-card') ||
                    child.classList.contains('contact-item') ||
                    child.classList.contains('skill-item')
                );

                siblings.forEach((sibling, index) => {
                    if (sibling === entry.target) {
                        sibling.style.transitionDelay = `${index * 0.15}s`;
                    }
                });
            }
        });
    }, {
        threshold: 0.15 // Trigger when 15% of the element is visible
    });

    // Observe each element with the .scroll-animate class
    scrollAnimateElements.forEach(element => {
        observer.observe(element);
    });

    // --- Enhanced circular progress bars with animation ---
    const circleProgressElements = document.querySelectorAll('.circle-progress');

    const animateCircleProgress = (element) => {
        const percent = element.getAttribute('data-percent');
        // Animate from 0 to the target percentage
        let currentPercent = 0;
        const interval = setInterval(() => {
            currentPercent += 1;
            element.style.setProperty('--percent', `${currentPercent}%`);

            if(currentPercent >= percent) {
                clearInterval(interval);
            }
        }, 20); // Animation duration depends on percentage value
    };

    // Observer for progress circles
    const circleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCircleProgress(entry.target);
                circleObserver.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        threshold: 0.6
    });

    circleProgressElements.forEach(circle => {
        circleObserver.observe(circle);
    });

    // --- Ultra-enhanced Navbar scroll effect with dynamic glass morphism ---
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    // Create animated background effect for navbar
    const navbarBg = document.createElement('div');
    navbarBg.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, rgba(18, 18, 24, 0.8), rgba(10, 10, 15, 0.8));
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        z-index: -1;
        transition: all 0.4s ease;
    `;
    navbar.style.position = 'relative';
    navbar.appendChild(navbarBg);

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Add subtle shadow to navbar on scroll
        if (scrollTop > 10) {
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2)';
            navbar.style.background = 'transparent';
            navbarBg.style.background = 'linear-gradient(135deg, rgba(18, 18, 24, 0.95), rgba(10, 10, 15, 0.95))';
            navbarBg.style.backdropFilter = 'blur(15px)';
            navbar.style.padding = '0.8rem 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'transparent';
            navbarBg.style.background = 'linear-gradient(135deg, rgba(18, 18, 24, 0.8), rgba(10, 10, 15, 0.8))';
            navbarBg.style.backdropFilter = 'blur(10px)';
            navbar.style.padding = '1.2rem 0';
        }

        lastScrollTop = scrollTop;
    });

    // --- Enhanced Button hover effects with ripple effect ---
    const buttons = document.querySelectorAll('.btn, .social-icon');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-4px)';
            button.style.boxShadow = '0 10px 25px var(--hover-glow)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
            button.style.boxShadow = 'none';
        });

        // Add ripple effect on click
        button.addEventListener('mousedown', (e) => {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
                z-index: 1000;
            `;

            button.appendChild(ripple);
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // --- Ultra-enhanced Service card hover effects with dynamic lighting ---
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        // Create dynamic light effect element
        const lightEffect = document.createElement('div');
        lightEffect.className = 'light-effect';
        lightEffect.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border-radius: 16px;
            background: radial-gradient(
                circle at center,
                rgba(255, 255, 255, 0.4) 0%,
                transparent 80%
            );
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
            z-index: 2;
        `;
        card.style.position = 'relative';
        card.appendChild(lightEffect);

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const angleY = (x - centerX) / 20; // Increased sensitivity
            const angleX = (centerY - y) / 20; // Increased sensitivity

            card.style.transform = `perspective(1200px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.03, 1.03, 1.03)`;

            // Position and show light effect
            lightEffect.style.background = `radial-gradient(
                circle at ${x}px ${y}px,
                rgba(255, 255, 255, 0.3) 0%,
                transparent 60%
            )`;
            lightEffect.style.opacity = '1';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            lightEffect.style.opacity = '0';
        });
    });

    // --- Enhanced Portfolio item hover effects ---
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.03) translateY(-5px)';
            item.style.zIndex = '10';
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1) translateY(0)';
            item.style.zIndex = '1';
        });
    });

    // --- Enhanced Contact form submission with animation ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Show loading animation
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Simulate sending data (in a real app, you would send to a server)
            setTimeout(() => {
                // Show success animation
                alert(`Thank you ${name}! Your message has been sent. We'll get back to you soon.`);

                // Reset form
                contactForm.reset();

                // Restore button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // --- Enhanced Parallax effect for hero section ---
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        const speed = 0.4;

        if (heroSection) {
            heroSection.style.backgroundPositionY = -(scrolled * speed) + 'px';
        }
    });

    // --- Typewriter effect for hero description ---
    const descriptionElement = document.querySelector('.description');
    const originalText = descriptionElement.textContent;
    descriptionElement.textContent = '';

    let i = 0;
    const speed = 50; // ms per character

    function typeWriter() {
        if (i < originalText.length) {
            descriptionElement.innerHTML += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        }
    }

    // Start typewriter effect after a delay
    setTimeout(typeWriter, 800);

    // --- Floating animation for social icons ---
    const socialIcons = document.querySelectorAll('.social-icons a');
    socialIcons.forEach((icon, index) => {
        // Add individual animation delays
        icon.style.animationDelay = `${index * 0.2}s`;
    });

    // --- Enhanced skill bars animation ---
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        // Add individual animation delays
        item.style.transitionDelay = `${Array.from(item.parentElement.children).indexOf(item) * 0.2}s`;
    });

    // --- Scroll progress indicator ---
    const createScrollIndicator = () => {
        const progressContainer = document.createElement('div');
        const progressBar = document.createElement('div');

        progressContainer.id = 'progress-container';
        progressContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: transparent;
            z-index: 9999;
        `;

        progressBar.id = 'progress-bar';
        progressBar.style.cssText = `
            height: 100%;
            width: 0%;
            background: linear-gradient(90deg, var(--secondary-color), #00ccff);
            transition: width 0.05s ease;
        `;

        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.offsetHeight;
            const winHeight = window.innerHeight;
            const scrollPercent = scrollTop / (docHeight - winHeight);
            const scrollPercentRounded = Math.round(scrollPercent * 100);

            progressBar.style.width = `${scrollPercentRounded}%`;
        });
    };

    createScrollIndicator();

    // --- View Project Button Functionality ---
    const viewProjectButtons = document.querySelectorAll('.view-project');
    viewProjectButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering the image click event
            const projectName = this.closest('.portfolio-overlay').querySelector('h3').textContent;
            alert(`Redirecting to ${projectName} project details page...`);
        });
    });
});