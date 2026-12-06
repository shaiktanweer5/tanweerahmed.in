
"use strict";

/* =====================================================
   TANWEER AHMED — PROFESSIONAL PORTFOLIO V2.0
   Shared JavaScript for homepage and project pages
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;


    /* =================================================
       01. SMOOTH REVEAL ANIMATIONS
    ================================================= */

    function initReveal() {

        if (
            reducedMotion ||
            !("IntersectionObserver" in window)
        ) {
            return;
        }

        const elements = document.querySelectorAll(
            "section:not(.hero), .timeline-item, .cert-card"
        );

        const observer = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);

                });

            },
            {
                threshold: 0.05
            }
        );

        elements.forEach(element => {

            if (
                element.getBoundingClientRect().top <
                window.innerHeight
            ) {
                return;
            }

            element.style.opacity = "0";
            element.style.transform = "translateY(18px)";
            element.style.transition =
                "opacity 650ms ease, transform 650ms ease";

            observer.observe(element);

        });

    }


    /* =================================================
       02. PROFESSIONAL ROLE ANIMATION
    ================================================= */

    function initTyping() {

        const typing = document.getElementById("typing");

        if (!typing) return;

        const roles = [
            "Cloud Security Architect",
            "Multi-Cloud Security",
            "Enterprise Cloud Architecture",
            "CNAPP & Cloud Governance",
            "Terraform & Automation",
            "AWS · Azure · Google Cloud"
        ];

        typing.textContent = roles[0];

        if (reducedMotion) return;

        let roleIndex = 0;
        let charIndex = roles[0].length;
        let deleting = true;

        function type() {

            const role = roles[roleIndex];

            if (deleting) {

                charIndex--;

            } else {

                charIndex++;

            }

            typing.textContent = role.substring(
                0,
                charIndex
            );

            if (!deleting && charIndex >= role.length) {

                deleting = true;

                setTimeout(type, 2400);

                return;

            }

            if (deleting && charIndex <= 0) {

                deleting = false;

                roleIndex = (roleIndex + 1) % roles.length;

                setTimeout(type, 450);

                return;

            }

            setTimeout(type, deleting ? 35 : 70);

        }

        setTimeout(type, 2400);

    }


    /* =================================================
       03. SUBTLE STAR BACKGROUND
    ================================================= */

    function initStars() {

        const stars = document.getElementById("stars");

        if (!stars) return;

        stars.setAttribute("aria-hidden", "true");

        stars.replaceChildren();

        const starCount = reducedMotion
            ? 15
            : window.innerWidth <= 768
                ? 25
                : 50;

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < starCount; i++) {

            const star = document.createElement("div");

            const size = Math.random() * 1.2 + 0.6;

            star.className = "star";

            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;

            star.style.width = `${size}px`;
            star.style.height = `${size}px`;

            star.style.background =
                "rgba(190, 215, 240, 0.28)";

            star.style.animationDelay =
                `${Math.random() * 8}s`;

            star.style.animationDuration =
                `${6 + Math.random() * 8}s`;

            if (reducedMotion) {

                star.style.animation = "none";
                star.style.opacity = "0.3";

            }

            fragment.appendChild(star);

        }

        stars.appendChild(fragment);

    }


    /* =================================================
       04. SUBTLE CURSOR GLOW
    ================================================= */

    function initCursorGlow() {

        const glow = document.getElementById("cursor-glow");

        if (!glow) return;

        glow.setAttribute("aria-hidden", "true");

        if (reducedMotion || !finePointer) {

            glow.style.display = "none";

            return;

        }

        glow.style.opacity = "0";

        glow.style.background =
            "radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)";

        let mouseX = 0;
        let mouseY = 0;
        let framePending = false;

        document.addEventListener(
            "pointermove",
            event => {

                mouseX = event.clientX;
                mouseY = event.clientY;

                if (framePending) return;

                framePending = true;

                requestAnimationFrame(() => {

                    glow.style.left = `${mouseX}px`;
                    glow.style.top = `${mouseY}px`;
                    glow.style.opacity = "1";

                    framePending = false;

                });

            },
            { passive: true }
        );

        document.documentElement.addEventListener(
            "pointerleave",
            () => {

                glow.style.opacity = "0";

            }
        );

    }


    /* =================================================
       05. PROFESSIONAL EXPERIENCE COUNTER
    ================================================= */

    function initExperienceCounter() {

        const counter = document.getElementById("expCounter");

        if (!counter) return;

        const originalText = counter.textContent.trim();

        const target = parseInt(originalText, 10);

        if (!Number.isFinite(target) || target <= 0) return;

        if (
            reducedMotion ||
            !("IntersectionObserver" in window)
        ) {
            return;
        }

        const suffix = originalText.includes("+") ? "+" : "";

        let started = false;

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting || started) return;

                    started = true;

                    observer.disconnect();

                    const duration = 850;
                    const startTime = performance.now();

                    function animate(currentTime) {

                        const progress = Math.min(
                            (currentTime - startTime) / duration,
                            1
                        );

                        const eased =
                            1 - Math.pow(1 - progress, 3);

                        const value = Math.floor(target * eased);

                        counter.textContent = `${value}${suffix}`;

                        if (progress < 1) {

                            requestAnimationFrame(animate);

                        } else {

                            counter.textContent = originalText;

                        }

                    }

                    requestAnimationFrame(animate);

                });

            },
            { threshold: 0.5 }
        );

        observer.observe(counter);

    }


    /* =================================================
       06. DECORATIVE IMAGE FALLBACK
    ================================================= */

    function initDecorativeImages() {

        const icons = document.querySelectorAll(
            ".floating-icons img"
        );

        icons.forEach(icon => {

            icon.setAttribute("alt", "");
            icon.setAttribute("aria-hidden", "true");

            function hideBrokenIcon() {

                icon.style.display = "none";

            }

            icon.addEventListener(
                "error",
                hideBrokenIcon,
                { once: true }
            );

            if (icon.complete && icon.naturalWidth === 0) {

                hideBrokenIcon();

            }

        });

    }


    /* =================================================
       07. REDUCED MOTION ACCESSIBILITY
    ================================================= */

    function initAccessibility() {

        if (!reducedMotion) return;

        const style = document.createElement("style");

        style.textContent = `
            *,
            *::before,
            *::after {
                animation: none !important;
                transition: none !important;
                scroll-behavior: auto !important;
            }
        `;

        document.head.appendChild(style);

    }


    /* =================================================
       08. INITIALIZE PORTFOLIO
    ================================================= */

    initAccessibility();
    initDecorativeImages();
    initReveal();
    initTyping();
    initStars();
    initCursorGlow();
    initExperienceCounter();

});
