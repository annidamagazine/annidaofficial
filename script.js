 // Animasi hapus dan ganti teks di bagian setelah navigasi
    const animatedText = document.getElementById('animated-text');
    const texts = ["Selamat Datang di Website Annida", "Majalah Annida Edisi 13"];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

function typeWriter() {
    const currentText = texts[textIndex];
    if (isDeleting) {
        animatedText.innerHTML = currentText.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex < 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(typeWriter, 500); // Pause sebelum mulai ketik lagi
            return;
        }
    } else {
        animatedText.innerHTML = currentText.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeWriter, 2000); // Pause sebelum hapus
            return;
        }
    }
    setTimeout(typeWriter, isDeleting ? 50 : 100); // Kecepatan hapus vs ketik
}
typeWriter();


    //countdown time produksi
const countdownDate = new Date("Feb 27, 2026 00:00:00").getTime();

const timer = setInterval(() => {
const now = new Date().getTime();
const distance = countdownDate - now;

const days = Math.floor(distance / (1000 * 60 * 60 * 24));
const hours = Math.floor(
(distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
);
const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
const seconds = Math.floor((distance % (1000 * 60)) / 1000);

document.getElementById("days").textContent = days
.toString()
.padStart(2, "0");
document.getElementById("hours").textContent = hours
.toString()
.padStart(2, "0");
document.getElementById("minutes").textContent = minutes
.toString()
.padStart(2, "0");
document.getElementById("seconds").textContent = seconds
.toString()
.padStart(2, "0");

if (distance < 0) {
  clearInterval(timer);

  document.querySelector(".countdown-container").innerHTML =
    "<div><h2 class='h2boi'>A new chapter begins… ANNIDA MAGAZINE, Issue 13, is finally here.</h2><img class='magazine-image' src='images/e-magazine/annida13.png' alt='Annida Magazine Edisi 13' style='width: 250px; margin-top: 15px; margin-bottom: 20px; float: none;;'><div ><a href='#' class='btn' onclick='openModal()'>Pre-Order</a></div></div>";
  const izinElement = document.getElementById("izin");
  if (izinElement) {
    izinElement.remove();
  }}
}, 1000);


 // Parallax effect on hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hal = document.querySelector('.hal::before');
    hal.style.transform = `translateY(${scrolled * 0.5}px)`;
});

function openModal() {
  document.getElementById("overlay").style.display = "flex";
  document.body.style.overflow = "hidden"; // matikan scroll
}

function closeModal() {
  document.getElementById("overlay").style.display = "none";
  document.body.style.overflow = "auto"; // hidupkan lagi scroll
}


// Fade-in on scroll for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.details, .event, footer').forEach(section => {
    observer.observe(section);
});

        // Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


