window.addEventListener('DOMContentLoaded', event => {

  var navbarShrink = function () {
      const navbarCollapsible = document.body.querySelector('#mainNav');
      if (!navbarCollapsible) {
          return;
      }
      if (window.scrollY === 0) {
          navbarCollapsible.classList.remove('navbar-shrink')
      } else {
          navbarCollapsible.classList.add('navbar-shrink')
      }

  };

  navbarShrink();

  document.addEventListener('scroll', navbarShrink);

  const mainNav = document.body.querySelector('#mainNav');
  if (mainNav) {
      new bootstrap.ScrollSpy(document.body, {
          target: '#mainNav',
          rootMargin: '0px 0px -40%',
      });
  };

  const navbarToggler = document.body.querySelector('.navbar-toggler');
  const responsiveNavItems = [].slice.call(
      document.querySelectorAll('#navbarResponsive .nav-link')
  );
  responsiveNavItems.map(function (responsiveNavItem) {
      responsiveNavItem.addEventListener('click', () => {
          if (window.getComputedStyle(navbarToggler).display !== 'none') {
              navbarToggler.click();
          }
      });
  });

});


const openBtn = document.querySelector('.open-modal-btn');
const contactModal = document.getElementById('contactModal');
const thankYouModal = document.getElementById('thankYou');
const closeButtons = document.querySelectorAll('.close');

openBtn.addEventListener('click', () => {
  contactModal.style.display = 'flex';
});

closeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.modal').style.display = 'none';
  });
});

window.addEventListener('click', (e) => {
  if (e.target === contactModal) {
    contactModal.style.display = 'none';
  }
  if (e.target === thankYouModal) {
    thankYouModal.style.display = 'none';
  }
});

const form = document.getElementById('contactForm');
form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  
  contactModal.style.display = 'none';

  thankYouModal.style.display = 'flex';

  setTimeout(() => {
    thankYouModal.style.display = 'none';
    form.reset(); 
  }, 3000);
});



document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetID = this.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetID);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


document.querySelectorAll('.open-contact-modal').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('name').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('contactModal').style.display = 'flex';
  });
});

document.querySelectorAll('.close').forEach(span => {
  span.onclick = () => {
    span.closest('.modal').style.display = 'none';
  }
});
document.getElementById('modal').style.display = 'flex';
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  console.log('Имя:', name);
  console.log('Телефон:', phone);
  
  document.getElementById('contactModal').style.display = 'none';
  document.getElementById('thankYou').style.display = 'block';
});
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  var contactModal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
  contactModal.hide();

  var thankYouModal = new bootstrap.Modal(document.getElementById('thankYou'));
  thankYouModal.show();
});
