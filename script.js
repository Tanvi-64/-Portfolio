let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x'); // fixed case
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x'); // fixed case and name
    navbar.classList.remove('active');
}
const typed = new Typed('.Multiple-text', {
      strings: ['Software Engineer', 'Web Designer','Senior Designer'],
      typeSpeed: 80,
      backSpeed: 80,
      backDelay: 1200,
      loop: true,
 });

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show'); //  This makes it repeat
    }
  });
}, {
  threshold: 0.1
});

// Apply to target elements
document.querySelectorAll('section, .services-box, .project-items').forEach((el, index) => {
  el.classList.add('animate');
  el.classList.add(`animate-delay-${(index % 6) + 1}`);
  observer.observe(el);
});

