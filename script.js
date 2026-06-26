
// ============================================================
//  Initialize AOS, Typed, PureCounter, and mobile toggle
// ============================================================

document.addEventListener('DOMContentLoaded', function() {

    // AOS
    AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true
    });

    // Typed
    if (document.querySelector('.typed')) {
        var typed = new Typed('.typed', {
            stringsElement: null,
            strings: ['a Full-Stack Developer', 'a Business Information Technology Student',
                'a Problem Solver', 'a Tech Enthusiast'
            ],
            loop: true,
            typeSpeed: 60,
            backSpeed: 30,
            backDelay: 2000,
            cursorChar: '|',
            autoInsertCss: true
        });
    }


    // Mobile header toggle
    const headerToggle = document.getElementById('headerToggle');
    const header = document.getElementById('header');

    if (headerToggle && header) {
        headerToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            header.classList.toggle('show');
            const icon = headerToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('bi-list');
                icon.classList.toggle('bi-x');
            }
        });

        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 1199) {
                if (!header.contains(e.target) && !headerToggle.contains(e.target)) {
                    header.classList.remove('show');
                    const icon = headerToggle.querySelector('i');
                    if (icon) {
                        icon.classList.add('bi-list');
                        icon.classList.remove('bi-x');
                    }
                }
            }
        });
    }

    // scrolling
    var toTopButton = document.getElementById("scroll-top");

    // When the user scrolls down 200px from the top of the document, show the button
    window.onscroll = function() {
        if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
            toTopButton.classList.add("show");
        } else {
            toTopButton.classList.remove("show");
        }
    }

    toTopButton.onclick = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // ============================================================
    //  FIXED: SCROLL SPY — active tab updates on scroll
    //  Uses getBoundingClientRect() for reliable section detection
    // ============================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navmenu a[href^="#"]');

    function updateActiveSection() {
        let currentId = '';

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            // Section is considered "active" when its top is at or above the middle of the viewport
            // and its bottom is below the top of the viewport.
            if (rect.top <= window.innerHeight / 2 && rect.bottom >= 0) {
                currentId = section.getAttribute('id');
            }
        });

        // If no section is found (e.g., at the very top), default to 'hero'
        if (!currentId && window.scrollY < 100) {
            currentId = 'hero';
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' + currentId) {
                link.classList.add('active');
            }
        });
    }

    // Run on scroll with requestAnimationFrame for performance
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateActiveSection();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Run on load and after any potential layout shifts
    window.addEventListener('load', function() {
        updateActiveSection();
    });

    // Also run after a short delay to catch any initial positioning issues
    setTimeout(updateActiveSection, 300);

    // Portfolio filter (simple isotope-like behavior)
    const filterItems = document.querySelectorAll('.portfolio-filters li');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterItems.length && portfolioItems.length) {
        filterItems.forEach(filter => {
            filter.addEventListener('click', function() {
                filterItems.forEach(f => f.classList.remove('filter-active'));
                this.classList.add('filter-active');

                const filterValue = this.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    if (filterValue === '*' || item.classList.contains(filterValue.replace(
                            '.', ''))) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

});
