/*================= toggle icon navbar ==================*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

/*================= scroll sections active link ==================*/
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });
  /*================= sticky navbar ==================*/
let header = document.querySelector('header');

header.classList.toggle('sticky', window.scrollY > 100);

  /*================= remove toggle icon and navbar when click navbar link (scroll) ==================*/
  menuIcon.classList.remove('bx-x');
  navbar.classList.remove('active');
};


/*================ scroll reveal ====================*/
ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .certificates-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });


new Typed('.multiple-text', {
/*================ typed js ====================*/
    strings: ['Student', 'Content Creator', 'Beginner Designer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});


// Read More untuk About + Services
document.querySelectorAll('.read-more-btn').forEach(button => {
  button.addEventListener('click', () => {
    const moreText = button.parentElement.querySelector('.more-text');
    if (moreText.style.display === 'none') {
      moreText.style.display = 'block';
      button.textContent = 'Read Less';
    } else {
      moreText.style.display = 'none';
      button.textContent = 'Read More';
    }
  });
});

// ===== TOMBOL TEMA GELAP / TERANG =====
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    themeBtn.textContent = '☀️';
  }
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeBtn.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
                            }

// ===== TOMBOL BAHASA PIL PINK =====
let tombolBahasa = document.createElement("button");
tombolBahasa.innerText = "ID | EN";
document.querySelector(".header").appendChild(tombolBahasa);

tombolBahasa.style.background = "#f41d73";
tombolBahasa.style.color = "white";
tombolBahasa.style.border = "none";
tombolBahasa.style.padding = "0.8rem 1.6rem";
tombolBahasa.style.borderRadius = "2rem";
tombolBahasa.style.fontSize = "1.4rem";
tombolBahasa.style.fontWeight = "700";
tombolBahasa.style.cursor = "pointer";
tombolBahasa.style.marginLeft = "1rem";

let lagiInggris = false;
let homeP = document.querySelector(".home-content p");
let homePAsli = homeP.innerText;

tombolBahasa.onclick = function() {
  lagiInggris = !lagiInggris;
  tombolBahasa.innerText = lagiInggris ? "EN | ID" : "ID | EN";
  if (lagiInggris) {
    homeP.innerText = "I am a 10th grade student with high learning spirit and interest in digital creativity.";
  } else {
    homeP.innerText = homePAsli;
  }
};
