let currentIndex = 0;
const slides = document.querySelectorAll('.carusel-item');
const totalSlides = slides.length;
let autoPlayInterval;

function showSlide(index){
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i == index);
    });
}

function nextSlide(){
    currentIndex = (currentIndex+1)%totalSlides;
    showSlide(currentIndex);
    lazyLoadImages();
}

function prevSlide(){
    currentIndex = (currentIndex-1+totalSlides)%totalSlides;
    showSlide(currentIndex);
    lazyLoadImages();
}

function startAutoPlay(){
    autoPlayInterval = setInterval(nextSlide, 3000);
}

function stopAutoPlay(){
    clearInterval(autoPlayInterval);
}

const carusel = document.querySelector('.carusel');
carusel.addEventListener('mouseenter', stopAutoPlay);
carusel.addEventListener('mouseleave', startAutoPlay);


function lazyLoadImages(){
    const lazyImage = document.querySelectorAll('.lazy');
    lazyImage.forEach(img =>{
        if (img.getBoundingClientRect().top<window.innerHeight && !img.src){
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        }
    });
}

window.addEventListener('scroll', lazyLoadImages);
window.addEventListener('resize', lazyLoadImages);

showSlide(currentIndex);
startAutoPlay();
lazyLoadImages();





