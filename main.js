
/* =========================================
   1. ANIMACIONES AL HACER SCROLL
========================================= */

const elementsToReveal = document.querySelectorAll(
    '.project-card, .about-content, .experience-card, .education-card, .skill-group, .contact-content'
);

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

elementsToReveal.forEach(element => {

    element.classList.add('reveal');

    observer.observe(element);

});


/* =========================================
   2. AÑO AUTOMÁTICO EN EL FOOTER
========================================= */

const footerYear = document.querySelector('.footer-year');

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}


/* =========================================
   3. BOTÓN VOLVER ARRIBA
========================================= */

const backToTopButton = document.querySelector('.back-to-top');

if (backToTopButton) {

    backToTopButton.addEventListener('click', () => {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

}


/* =========================================
   4. COPIAR EMAIL
========================================= */

const copyEmailButton = document.querySelector('.copy-email');

if (copyEmailButton) {

    copyEmailButton.addEventListener('click', async () => {

        const email = copyEmailButton.dataset.email;

        try {

            await navigator.clipboard.writeText(email);

            const originalText = copyEmailButton.textContent;

            copyEmailButton.textContent = '¡Email copiado!';

            setTimeout(() => {

                copyEmailButton.textContent = originalText;

            }, 2000);

        } catch (error) {

            console.error('No se pudo copiar el email:', error);

        }

    });

}


/* =========================================
   5. MENÚ MÓVIL
========================================= */

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {

    menuButton.addEventListener('click', () => {

        navigation.classList.toggle('active');

        menuButton.classList.toggle('active');

    });

    const navigationLinks = navigation.querySelectorAll('a');

    navigationLinks.forEach(link => {

        link.addEventListener('click', () => {

            navigation.classList.remove('active');

            menuButton.classList.remove('active');

        });

    });

}
