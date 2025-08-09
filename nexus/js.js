
const hero = document.querySelector('.hero');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots-container');

const images = [
    'url("heroSection/IMG_1273.jpg")',
    'url("heroSection/IMG_1310.jpg")',
    'url("heroSection/IMG_1338.jpg")',
];

let currentIndex = 0;

function showSlide(index) {
    hero.style.backgroundImage = images[index];
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % images.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showSlide(currentIndex);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

setInterval(nextSlide, 5000); // auto-slide every 5s

// Create dots
images.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
        currentIndex = index;
        showSlide(currentIndex);
    });
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateDots(index) {
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function showSlide(index) {
    hero.style.backgroundImage = images[index];
    updateDots(index);
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % images.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showSlide(currentIndex);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

setInterval(nextSlide, 5000); // Auto-slide

// Initialize first image
function countUp() {
    const counters = document.querySelectorAll('.stat-item h4');
    const speed = 200;

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const increment = Math.ceil(target / speed);

        const update = setInterval(() => {
            count += increment;
            if (count >= target) {
                counter.innerText = target.toLocaleString();
                clearInterval(update);
            } else {
                counter.innerText = count.toLocaleString();
            }
        }, 20);
    });
}

function handleScroll() {
    const statsSection = document.querySelector('.stats');
    const sectionTop = statsSection.getBoundingClientRect().top;
    const visible = sectionTop < window.innerHeight - 100;

    if (visible) {
        countUp();
        window.removeEventListener('scroll', handleScroll);
    }
}

window.addEventListener('scroll', handleScroll);

