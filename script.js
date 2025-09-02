// Navigation toggle for mobile
const menuToggle = document.querySelector('.menu-toggle');
const navUl = document.querySelector('nav ul');

menuToggle?.addEventListener('click', () => {
  navUl.classList.toggle('active');
});

// Section reveal animation on scroll
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if(elementTop < windowHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Simple contact form validation
const contactForm = document.querySelector('#contactForm');
if(contactForm){
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    let valid = true;
    const errorMsg = contactForm.querySelector('.error');

    if(!name || !email || !message){
      errorMsg.textContent = 'Please fill out all fields.';
      valid = false;
    } else if(!email.match(/^\S+@\S+\.\S+$/)){
      errorMsg.textContent = 'Please enter a valid email.';
      valid = false;
    } else {
      errorMsg.textContent = '';
    }

    if(valid) {
      alert('Thank you for contacting Pavina!');
      contactForm.reset();
    }
  });
}
