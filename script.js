// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll('.nav-tags a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// Smooth scroll for same-page navigation links
const allNavLinks = document.querySelectorAll('.nav-menu a');
allNavLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');

    // Only prevent default if the link is an anchor within the same page
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 70,
          behavior: 'smooth'
        });
      }
    }
    // If href points to another page, allow normal navigation
  });
});

// Waving hand animation
const wave = document.querySelector('.wave');
if (wave) {
  let rotate = 0;
  setInterval(() => {
    rotate = rotate === 20 ? -20 : 20;
    wave.style.transform = `rotate(${rotate}deg)`;
  }, 500);
}

// Fade-in effect for elements on scroll
const fadeInElements = document.querySelectorAll('.details, .details-a, .details-b, .details-c, .hero-image, .project-card, .education-item, .certificate-card');
const options = { threshold: 0.1 };
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      entry.target.style.transition = 'all 0.6s ease-out';
      observer.unobserve(entry.target);
    }
  });
}, options);

fadeInElements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(30px)';
  observer.observe(el);
});

// Certificate Modal Functionality
function openModal(certificateTitle) {
  // You can implement modal functionality here
  console.log('Opening certificate:', certificateTitle);
  // For now, we'll just show an alert
  alert(`Viewing certificate: ${certificateTitle}\n\nIn a full implementation, this would open a modal with certificate details.`);
}

function closeModal() {
  // Close modal implementation
  console.log('Closing modal');
}

// Add loading animation
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease-in';
  
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// Add scroll to top functionality
const scrollToTop = document.createElement('button');
scrollToTop.innerHTML = '↑';
scrollToTop.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  background: linear-gradient(45deg, #ff6b6b, #ffd93d);
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  opacity: 0;
  transition: all 0.3s ease;
  z-index: 1000;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
`;

document.body.appendChild(scrollToTop);

scrollToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    scrollToTop.style.opacity = '1';
  } else {
    scrollToTop.style.opacity = '0';
  }
});