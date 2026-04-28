// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(15, 15, 35, 0.98)';
  } else {
    navbar.style.background = 'rgba(15, 15, 35, 0.95)';
  }
});

// Reveal animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      
      // Animate skill bars
      if (entry.target.querySelector('.skill-progress-fill')) {
        animateSkillBars(entry.target);
      }
      
      // Animate stats
      if (entry.target.querySelector('.stat-number')) {
        animateStats(entry.target);
      }
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});

// Animate skill progress bars
function animateSkillBars(container) {
  container.querySelectorAll('.skill-progress').forEach(bar => {
    const percent = bar.dataset.percent;
    const fill = bar.querySelector('.skill-progress-fill');
    fill.style.width = percent + '%';
    fill.dataset.percent = percent;
  });
}

// Animate stats counters
function animateStats(container) {
  container.querySelectorAll('.stat-number').forEach(stat => {
    const target = parseInt(stat.dataset.target);
    const increment = target / 100;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      stat.textContent = Math.floor(current);
    }, 20);
  });
}

// Project filtering
document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    button.classList.add('active');
    
    // Filter projects
    document.querySelectorAll('.project-card').forEach(card => {
      const category = card.dataset.category;
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 100);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        card.classList.add('hidden');
      }
    });
  });
});

// Custom cursor
document.addEventListener('mousemove', (e) => {
  const cursor = document.querySelector('.cursor');
  const cursor2 = document.querySelector('.cursor2');
  
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  
  cursor2.style.left = e.clientX + 'px';
  cursor2.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .project-card, .skill-category').forEach(el => {
  el.addEventListener('mouseenter', () => {
    document.querySelector('.cursor').classList.add('cursor-follower');
    document.querySelector('.cursor2').classList.add('cursor-follower');
  });
  
  el.addEventListener('mouseleave', () => {
    document.querySelector('.cursor').classList.remove('cursor-follower');
    document.querySelector('.cursor2').classList.remove('cursor-follower');
  });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Form submission
document.querySelector('.contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Your message has been sent. 🚀');
  e.target.reset();
});

// Initialize active nav link on page load
window.addEventListener('load', () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
        });
        const id = entry.target.getAttribute('id');
        document.querySelector(`a[href="#${id}"]`)?.classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  
  sections.forEach(section => {
    observer.observe(section);
  });
});