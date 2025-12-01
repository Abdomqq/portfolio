/**
 * Portfolio Website JavaScript
 * Handles interactive elements like navigation, animations, theme toggle, and more
 * For a bold and creative developer portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded');
    // Elements
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');
    const header = document.querySelector('header');
    const testimonialSlider = document.querySelector('.testimonials-slider');
    const dots = document.querySelectorAll('.dot');
    const contactForm = document.querySelector('.contact-form');
    const themeToggle = document.querySelector('.theme-toggle');
    const typedTextElement = document.querySelector('.typed-text');
    const projectCards = document.querySelectorAll('.project-card');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const prevButton = document.querySelector('.prev-btn');
    const nextButton = document.querySelector('.next-btn');

    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: false,
        mirror: true
    });

    // Apply theme immediately before other initializations
    applyTheme();

    // Function to apply theme based on saved preference
    function applyTheme() {
        const savedTheme = localStorage.getItem('theme');
        console.log('Applying saved theme:', savedTheme);

        if (savedTheme === 'light' && themeToggle) {
            document.body.classList.add('light-mode');
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        }
    }

    // Theme Toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');

            // Update icon
            const icon = themeToggle.querySelector('i');
            if (document.body.classList.contains('light-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }

            // Save preference
            const theme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
            localStorage.setItem('theme', theme);
            console.log('Theme set to:', theme);
        });
    }

    // Typed.js for dynamic text
    if (typedTextElement) {
        new Typed(typedTextElement, {
            strings: [
                'Langchain Development',
                'n8n Automation',
                'Data Science',
                'AI Solutions',
                'Problem Solving'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true
        });
    }

    // Mobile Navigation
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');

            // Animate hamburger
            const spans = hamburger.querySelectorAll('span');
            if (hamburger.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Close mobile menu when clicking on a link
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');

                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Orbit Animation for Tech Icons
    const orbit = document.querySelector('.orbit');
    if (orbit) {
        const techIcons = orbit.querySelectorAll('.tech-icon');
        const totalIcons = techIcons.length;

        techIcons.forEach((icon, index) => {
            // Calculate position on the orbit
            const angle = (index / totalIcons) * Math.PI * 2; // in radians
            const delay = index * 0.5; // staggered animation

            // Set animation
            icon.style.animation = `orbit 15s linear infinite ${delay}s`;
        });
    }

    // Timeline interactions
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length > 0) {
        timelineItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.classList.add('active');
            });

            item.addEventListener('mouseleave', () => {
                item.classList.remove('active');
            });
        });
    }

    // Testimonial Slider
    let currentSlide = 0;
    const testimonialCards = document.querySelectorAll('.testimonial-card');

    function showSlide(index) {
        if (index >= testimonialCards.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = testimonialCards.length - 1;
        } else {
            currentSlide = index;
        }

        if (testimonialSlider) {
            testimonialSlider.style.transform = `translateX(-${currentSlide * 100}%)`;

            // Update dots
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlide);
            });
        }
    }

    // Set up dot navigation
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            showSlide(i);
        });
    });

    // Set up prev/next buttons
    if (prevButton && nextButton) {
        prevButton.addEventListener('click', () => {
            showSlide(currentSlide - 1);
        });

        nextButton.addEventListener('click', () => {
            showSlide(currentSlide + 1);
        });
    }

    // Auto-advance slides
    let slideInterval;

    function startSlideInterval() {
        slideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }

    function stopSlideInterval() {
        clearInterval(slideInterval);
    }

    // Start auto-advance
    if (testimonialSlider) {
        startSlideInterval();

        // Pause on hover
        testimonialSlider.addEventListener('mouseenter', stopSlideInterval);
        testimonialSlider.addEventListener('mouseleave', startSlideInterval);
    }

    // Project filtering
    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));

                // Add active class to clicked button
                button.classList.add('active');

                const filter = button.getAttribute('data-filter');

                projectCards.forEach(card => {
                    if (filter === 'all') {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.classList.remove('filtered');
                        }, 10);
                    } else if (card.classList.contains(filter)) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.classList.remove('filtered');
                        }, 10);
                    } else {
                        card.classList.add('filtered');
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // Project card flip effect
    if (projectCards.length > 0) {
        projectCards.forEach(card => {
            card.addEventListener('click', () => {
                card.classList.toggle('flipped');
            });
        });
    }

    // Skills Radar Chart
    const radarChart = document.getElementById('skills-radar-chart');
    if (radarChart) {
        const ctx = radarChart.getContext('2d');

        // Get skill data from HTML
        const skillTags = document.querySelectorAll('.skill-tag');
        const skillLabels = [];
        const skillValues = [];

        skillTags.forEach(tag => {
            const label = tag.getAttribute('data-skill');
            const value = parseInt(tag.getAttribute('data-level'), 10);

            if (label && !isNaN(value)) {
                skillLabels.push(label);
                skillValues.push(value);
            }
        });

        // Create chart
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: skillLabels,
                datasets: [{
                    label: 'Skill Level',
                    data: skillValues,
                    backgroundColor: 'rgba(157, 78, 221, 0.2)',
                    borderColor: 'rgba(157, 78, 221, 1)',
                    pointBackgroundColor: 'rgba(6, 214, 160, 1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(157, 78, 221, 1)'
                }]
            },
            options: {
                scales: {
                    r: {
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            color: 'rgba(255, 255, 255, 0.7)',
                            font: {
                                family: "'Space Grotesk', sans-serif"
                            }
                        },
                        ticks: {
                            backdropColor: 'transparent',
                            color: 'rgba(255, 255, 255, 0.5)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // Form submission with validation and animation
    if (contactForm) {
        const formInputs = contactForm.querySelectorAll('input, textarea');

        // Add focus effects to form inputs
        formInputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', () => {
                if (input.value.trim() === '') {
                    input.parentElement.classList.remove('focused');
                }
            });

            // Check if input has value on load
            if (input.value.trim() !== '') {
                input.parentElement.classList.add('focused');
            }
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Simple validation
            let isValid = true;
            let errorMessage = '';

            if (!name.trim()) {
                isValid = false;
                errorMessage = 'Please enter your name';
            } else if (!email.trim() || !email.includes('@')) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            } else if (!message.trim()) {
                isValid = false;
                errorMessage = 'Please enter your message';
            }

            if (!isValid) {
                // Show error with animation
                const formError = document.createElement('div');
                formError.className = 'form-error';
                formError.textContent = errorMessage;
                formError.style.opacity = '0';

                // Remove any existing error
                const existingError = contactForm.querySelector('.form-error');
                if (existingError) {
                    existingError.remove();
                }

                contactForm.appendChild(formError);

                // Animate error in
                setTimeout(() => {
                    formError.style.opacity = '1';
                }, 10);

                // Remove error after 3 seconds
                setTimeout(() => {
                    formError.style.opacity = '0';
                    setTimeout(() => {
                        formError.remove();
                    }, 300);
                }, 3000);

                return;
            }

            // Show success message with animation
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;

            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitButton.disabled = true;

            // Simulate sending (would be replaced with actual API call)
            setTimeout(() => {
                // Success animation
                submitButton.innerHTML = '<i class="fas fa-check"></i> Sent!';
                submitButton.classList.add('success');

                // Create success message
                const successMessage = document.createElement('div');
                successMessage.className = 'form-success';
                successMessage.textContent = `Thank you for your message, ${name}! I'll get back to you soon.`;
                successMessage.style.opacity = '0';

                contactForm.appendChild(successMessage);

                // Animate success in
                setTimeout(() => {
                    successMessage.style.opacity = '1';
                }, 10);

                // Reset form after delay
                setTimeout(() => {
                    contactForm.reset();
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                    submitButton.classList.remove('success');

                    // Fade out success message
                    successMessage.style.opacity = '0';
                    setTimeout(() => {
                        successMessage.remove();
                    }, 300);

                    // Remove focused class from all inputs
                    formInputs.forEach(input => {
                        input.parentElement.classList.remove('focused');
                    });
                }, 3000);
            }, 1500);
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Add active class to nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');

                // Smooth scroll with offset for header
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for header height
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlight active section in navigation based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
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

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);

    // Scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const nextSection = document.querySelector('#about');
            if (nextSection) {
                window.scrollTo({
                    top: nextSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Glitch effect on hover for elements with .glitch-hover class
    const glitchElements = document.querySelectorAll('.glitch-hover');
    glitchElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.classList.add('glitching');
        });

        element.addEventListener('mouseleave', () => {
            element.classList.remove('glitching');
        });
    });

    // Initialize custom cursor if enabled
    const customCursor = document.querySelector('.custom-cursor');
    if (customCursor) {
        document.addEventListener('mousemove', (e) => {
            customCursor.style.left = `${e.clientX}px`;
            customCursor.style.top = `${e.clientY}px`;
        });

        // Add active class on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-tag');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                customCursor.classList.add('active');
            });

            el.addEventListener('mouseleave', () => {
                customCursor.classList.remove('active');
            });
        });
    }

    // Parallax effect on scroll
    const parallaxElements = document.querySelectorAll('.parallax');
    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', () => {
            parallaxElements.forEach(element => {
                const speed = element.getAttribute('data-speed') || 0.5;
                const yPos = -(window.scrollY * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
});