// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add active state to navigation links on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    let activeLink = null;
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
            activeLink = link;
        }
    });

    // On phones the nav is one horizontally scrolling row: keep the active
    // link visible by scrolling that row only (never the page itself).
    const row = document.querySelector('.nav-links');
    if (activeLink && row && row.scrollWidth > row.clientWidth &&
            activeLink !== row._lastActive) {
        row._lastActive = activeLink;
        const li = activeLink.parentElement.getBoundingClientRect();
        const box = row.getBoundingClientRect();
        const left = row.scrollLeft + (li.left - box.left) -
            (row.clientWidth - li.width) / 2;
        row.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe topic cards and other elements
document.querySelectorAll('.topic-card, .speaker-card, .organizer-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Add fade-in animation
const style = document.createElement('style');
style.textContent = `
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
