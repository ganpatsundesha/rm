/* ==========================================
   THE WHITE STUDIO BY SWATI
   Multi-Page JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {

    // ========== LOADING SCREEN ==========
    var loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', function () {
            setTimeout(function () {
                loader.classList.add('hidden');
                document.body.style.overflow = 'auto';
                initGSAPAnimations();
            }, 1000);
        });
        document.body.style.overflow = 'hidden';
    } else {
        // No loader on subpages, init animations immediately
        window.addEventListener('load', function () {
            initGSAPAnimations();
        });
    }

    // ========== HEADER SCROLL ==========
    var header = document.getElementById('header');
    var floatingBook = document.getElementById('floating-book');

    window.addEventListener('scroll', function () {
        var scrollY = window.scrollY;
        if (header && !header.classList.contains('header-dark')) {
            if (scrollY > 80) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        if (floatingBook) {
            if (scrollY > 400) {
                floatingBook.classList.add('visible');
            } else {
                floatingBook.classList.remove('visible');
            }
        }
    });

    // ========== MOBILE MENU ==========
    var menuToggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('nav');

    if (menuToggle && nav) {
        var overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);

        function toggleMenu() {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : 'auto';
        }

        menuToggle.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);

        document.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                if (nav.classList.contains('active')) toggleMenu();
            });
        });
    }

    // ========== SMOOTH SCROLL (same-page anchors) ==========
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href === '#') return;
            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                var offset = 80;
                var pos = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: pos, behavior: 'smooth' });
            }
        });
    });

    // ========== SLICK SLIDERS (only if present) ==========
    if (typeof $ !== 'undefined') {
        // Testimonial Slider
        if ($('.testimonial-slider').length) {
            $('.testimonial-slider').slick({
                dots: true,
                arrows: false,
                infinite: true,
                speed: 600,
                slidesToShow: 1,
                slidesToScroll: 1,
                autoplay: true,
                autoplaySpeed: 4500,
                cssEase: 'ease-in-out',
                adaptiveHeight: true
            });
        }
    }

    // ========== FAQ ACCORDION ==========
    document.querySelectorAll('.faq-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var item = this.parentElement;
            var isActive = item.classList.contains('active');

            // Close all
            document.querySelectorAll('.faq-item').forEach(function (el) {
                el.classList.remove('active');
            });

            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ========== GSAP ANIMATIONS ==========
    function initGSAPAnimations() {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        gsap.registerPlugin(ScrollTrigger);

        var animElements = document.querySelectorAll('.animate-on-scroll');
        animElements.forEach(function (el, i) {
            gsap.fromTo(el,
                { opacity: 0, y: 50 },
                {
                    opacity: 1, y: 0, duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    },
                    delay: (i % 4) * 0.1
                }
            );
        });

        // Parallax for journey/cta banners
        document.querySelectorAll('.journey-bg, .cta-banner-bg').forEach(function (bg) {
            gsap.to(bg, {
                yPercent: 15,
                ease: 'none',
                scrollTrigger: {
                    trigger: bg.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        });
    }
});
