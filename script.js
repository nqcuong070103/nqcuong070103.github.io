document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        if (hamburger.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    }));

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Active Navigation Highlight on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('href').includes(current)) {
                li.classList.add('active');
            }
        });
    });

    // Theme Toggle Logic
    const themeCheckbox = document.getElementById('theme-toggle-checkbox');
    const root = document.documentElement;

    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        root.classList.add('light-mode');
        if (themeCheckbox) themeCheckbox.checked = true;
    }

    if (themeCheckbox) {
        themeCheckbox.addEventListener('change', () => {
            if (themeCheckbox.checked) {
                root.classList.add('light-mode');
                localStorage.setItem('portfolio-theme', 'light');
            } else {
                root.classList.remove('light-mode');
                localStorage.setItem('portfolio-theme', 'dark');
            }
        });
    }

    // Inline Document Viewer Logic
    const viewerSection = document.getElementById('doc-viewer-section');
    const closeDocBtn = document.getElementById('close-doc-btn');
    const inlineViewerBody = document.getElementById('inline-viewer-body');
    const projectsSection = document.getElementById('projects');

    if (closeDocBtn) {
        closeDocBtn.addEventListener('click', () => {
            viewerSection.style.display = 'none';
            inlineViewerBody.innerHTML = '';
            
            // Scroll back to projects
            const headerOffset = 70;
            const elementPosition = projectsSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        });
    }

    // Handle view file clicks
    const viewButtons = document.querySelectorAll('a[href$=".pdf"]');
    
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const fileUrl = this.getAttribute('href');
            
            // Show inline section
            viewerSection.style.display = 'block';
            
            // Inject iframe
            inlineViewerBody.innerHTML = `<iframe src="${fileUrl}" style="width:100%; height:100%; border:none; display:block; border-radius: 12px; background: white;"></iframe>`;
            
            // Scroll to the viewer section
            const headerOffset = 70;
            const elementPosition = viewerSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        });
    });

    // Initialize tsParticles 3D Interactive Network
    if (window.tsParticles) {
        tsParticles.load("particles-js", {
            fpsLimit: 60,
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: ["#3b82f6", "#8b5cf6", "#ec4899", "#06b6d4"] },
                shape: { type: "circle" },
                opacity: { 
                    value: { min: 0.2, max: 0.8 }, 
                    animation: { enable: true, speed: 1, minimumValue: 0.1 } 
                },
                size: { 
                    value: { min: 1, max: 4 }, 
                    animation: { enable: true, speed: 2, minimumValue: 0.1 } 
                },
                links: {
                    enable: true,
                    distance: 150,
                    color: "#8b5cf6",
                    opacity: 0.4,
                    width: 1.5
                },
                move: {
                    enable: true,
                    speed: 1.5,
                    direction: "none",
                    outModes: { default: "out" }
                },
                zIndex: {
                    value: { min: 0, max: 100 },
                    opacityRate: 0.5,
                    sizeRate: 0.5,
                    velocityRate: 0.5
                }
            },
            interactivity: {
                detectsOn: "window",
                events: {
                    onHover: {
                        enable: true,
                        mode: ["grab", "bubble"],
                        parallax: { enable: true, force: 60, smooth: 10 }
                    },
                    onClick: { enable: true, mode: "push" },
                    resize: true
                },
                modes: {
                    grab: { distance: 200, links: { opacity: 0.8 } },
                    bubble: { distance: 200, size: 8, duration: 2, opacity: 1, speed: 3 },
                    push: { quantity: 4 }
                }
            },
            detectRetina: true
        });
    }

    // Competency Panel Toggle Logic
    const btnBefore = document.getElementById('btn-before');
    const btnAfter = document.getElementById('btn-after');
    const progressVals = document.querySelectorAll('.progress-val');
    const progressFills = document.querySelectorAll('.progress-fill');
    const compDescs = document.querySelectorAll('.comp-desc');

    function setCompetencyState(state) {
        if (state === 'before') {
            btnBefore.classList.add('active');
            btnBefore.style.background = 'var(--card-bg)';
            btnBefore.style.color = 'var(--text-color)';
            
            btnAfter.classList.remove('active');
            btnAfter.style.background = 'transparent';
            btnAfter.style.color = 'var(--text-muted)';
            
            progressVals.forEach(el => el.textContent = el.dataset.before);
            progressFills.forEach(el => el.style.width = el.dataset.before);
            compDescs.forEach(el => el.textContent = el.dataset.before);
        } else {
            btnAfter.classList.add('active');
            btnAfter.style.background = 'var(--card-bg)';
            btnAfter.style.color = 'var(--text-color)';
            
            btnBefore.classList.remove('active');
            btnBefore.style.background = 'transparent';
            btnBefore.style.color = 'var(--text-muted)';
            
            progressVals.forEach(el => el.textContent = el.dataset.after);
            progressFills.forEach(el => el.style.width = el.dataset.after);
            compDescs.forEach(el => el.textContent = el.dataset.after);
        }
    }

    if (btnBefore && btnAfter) {
        btnBefore.addEventListener('click', () => setCompetencyState('before'));
        btnAfter.addEventListener('click', () => setCompetencyState('after'));
    }

    // Spotlight Effect for Cards
    const cards = document.querySelectorAll(".bento-item, .project-card, .competency-item, .glass-panel");
    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });
});
