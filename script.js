// Toggle mobile menu visibility
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    // Toggle the hamburger icon to an 'X' icon and back
    menuIcon.querySelector('i').classList.toggle('bx-x');
    // Toggle the navigation menu visibility
    navbar.classList.toggle('active');
};

// Initialize Typed.js for dynamic typing animation in the Hero section
if(document.querySelector('.multiple-text')) {
    const typed = new Typed('.multiple-text', {
        strings: ['Student', 'Web Developer', 'Tech Enthusiast'],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 1200,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Highlight the active navigation link based on scroll position
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                let activeLink = document.querySelector('header nav a[href*=' + id + ']');
                if(activeLink) {
                    activeLink.classList.add('active');
                }
            });
        }
    });

    // Automatically close the mobile menu when scrolling starts
    menuIcon.querySelector('i').classList.remove('bx-x');
    navbar.classList.remove('active');
};
