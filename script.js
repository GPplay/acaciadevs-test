document.addEventListener('DOMContentLoaded', function () {
    // Initialize AOS for scroll animations
    AOS.init({
        duration: 1000, // Animation duration
        once: true,     // Whether animation should happen only once
    });

    // List of technologies to display in the slider
    const technologies = [
        { name: 'AWS', img: 'aws.png' },
        { name: 'Blender', img: 'blender.png' },
        { name: 'C#', img: 'csharp.png' },
        { name: 'Django', img: 'django.png' },
        { name: 'Docker', img: 'docker.png' },
        { name: 'Firebase', img: 'firebase.png' },
        { name: 'Flutter', img: 'flutter.png' },
        { name: 'HTML5', img: 'html5.png' },
        { name: 'Laravel', img: 'laravel.png' },
        { name: 'MongoDB', img: 'mongodb.png' },
        { name: 'Node.js', img: 'nodejs.png' },
        { name: 'PHP', img: 'php.png' },
        { name: 'Python', img: 'python.png' },
        { name: 'React', img: 'react.png' },
        { name: 'TypeScript', img: 'typescript.png' },
        { name: 'Unity', img: 'unity.png' },
    ];

    const sliderWrapper = document.querySelector('.swiper-wrapper');

    // Check if the slider element exists before trying to add to it
    if (sliderWrapper) {
        technologies.forEach(tech => {
            const slide = document.createElement('div');
            slide.classList.add('swiper-slide');
            // Corrected the image path to point to the Assets/tech-logos/ directory
            slide.innerHTML = `
                <img src="Assets/tech-logos/${tech.img}" alt="${tech.name}">
                <span>${tech.name}</span>
            `;
            sliderWrapper.appendChild(slide);
        });
    } else {
        console.error('Slider wrapper not found!');
    }

    // Initialize Swiper slider
    const swiper = new Swiper('.swiper-container', {
        loop: true,
        slidesPerView: 'auto',
        spaceBetween: 30,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        // Responsive breakpoints
        breakpoints: {
            640: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 5,
                spaceBetween: 40,
            },
            1024: {
                slidesPerView: 7,
                spaceBetween: 50,
            },
        }
    });
});
