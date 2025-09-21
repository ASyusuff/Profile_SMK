// Add event listener to the menu button
document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.querySelector(".menu-button");
    const menu = document.querySelector(".menu");

    menuButton.addEventListener("click", function () {
        menu.classList.toggle("active");
    });
});

// Add event listener to the scroll button
document.addEventListener("DOMContentLoaded", function () {
    const scrollButton = document.querySelector(".scroll-button");
    const header = document.querySelector("header");

    scrollButton.addEventListener("click", function () {
        window.scrollTo({
            top: header.offsetHeight,
            behavior: "smooth"
        });
    });
});

document.addEventListener("DOMContentLoaded", function() {
    // Efek scroll smooth
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Efek typing untuk teks "Saya adalah..."
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");

    const textArray = ["Siswa SMK Negeri 1 Doko", "Junior Front-end Developer", "Siswa Jurusan Teknik Komputer dan Jaringan", "Penggila Teknologi"];
    const typingDelay = 100;
    const erasingDelay = 25;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } 
        else {
            cursorSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } 
        else {
            cursorSpan.classList.remove("typing");
            textArrayIndex++;
            if(textArrayIndex>=textArray.length) textArrayIndex=0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    if(textArray.length) setTimeout(type, newTextDelay + 250);

    // Fungsi untuk menu responsif
    const menuButton = document.querySelector('.menu-button');
    const navMenu = document.querySelector('.nav-menu');

    menuButton.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Menutup menu saat item menu diklik
    navMenu.querySelectorAll('a').forEach(item => {
        item.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Menutup menu saat mengklik di luar menu
    document.addEventListener('click', function(event) {
        const isClickInsideMenu = navMenu.contains(event.target);
        const isClickOnMenuButton = menuButton.contains(event.target);
        if (!isClickInsideMenu && !isClickOnMenuButton && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });

    // Highlight menu item aktif saat scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 60) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });

});
