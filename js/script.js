
const backendUrl = 'https://formspree.io/f/mdalkdbv';

document.addEventListener('DOMContentLoaded', () => {

    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });

                history.pushState(null, '', targetId);

                document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav .nav-links li a');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`nav a[href="#${entry.target.id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(section => observer.observe(section));

    document.querySelector('nav a[href="#home"]')?.classList.add('active');

    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    const setTheme = theme => {
        body.classList.toggle('dark-mode', theme === 'dark');
        darkModeToggle.innerHTML = theme === 'dark'
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', theme);
    };

        setTheme('light'); 

    darkModeToggle.addEventListener('click', () => {
        setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark');
    });

    const contactForm = document.querySelector('.contact-form');
    const submitButton = document.getElementById('submit-button');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            formMessage.textContent = '';
            formMessage.className = '';

            const formData = new FormData(contactForm);

            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            try {
                const response = await fetch(backendUrl, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                const data = await response.json();

                if (response.ok) {
                    formMessage.textContent = 'Message sent successfully! ✅';
                    formMessage.classList.add('success', 'show');
                    contactForm.reset();
                } else {
                    formMessage.textContent = data.error || 'Something went wrong.';
                    formMessage.classList.add('error', 'show');
                }

            } catch (error) {
                console.error(error);
                formMessage.textContent = 'Network error. Please try again.';
                formMessage.classList.add('error', 'show');
            } finally {
                submitButton.textContent = 'Send Message';
                submitButton.disabled = false;

                setTimeout(() => {
                    formMessage.classList.remove('show');
                    formMessage.textContent = '';
                    formMessage.className = '';
                }, 5000);
            }
        });
    }
});
