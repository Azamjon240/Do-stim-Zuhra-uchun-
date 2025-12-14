document.addEventListener('DOMContentLoaded', () => {

    // -----------------------------------------------------
    // MUSIQA BOSHQARUVI
    // -----------------------------------------------------
    const music = document.getElementById('background-music');
    const musicToggle = document.getElementById('music-toggle');
    let isPlaying = false;

    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            music.pause();
            musicToggle.textContent = '🎶 Musiqa: Yoqish';
        } else {
            // Avtomatik ijro cheklovlari tufayli 'play()' faqat foydalanuvchi interaksiyasida ishga tushadi
            music.play().then(() => {
                musicToggle.textContent = '⏸️ Musiqa: Oʻchirish';
            }).catch(error => {
                 // Foydalanuvchi "Yoqish" tugmasini bosgandan keyin ham ijro bo'lmasa, xabar berish
                musicToggle.textContent = '❌ Musiqa: Ijro qilinmadi (Faylni tekshiring)';
            });
        }
        isPlaying = !isPlaying;
    });

    // -----------------------------------------------------
    // 1) Hero Section Boshlanishi
    // -----------------------------------------------------
    document.getElementById('start-journey').addEventListener('click', () => {
        // Scroll to the Mood Check section
        document.getElementById('mood-check').scrollIntoView({ behavior: 'smooth' });
    });

    // -----------------------------------------------------
    // 2) Kayfiyat Termometri
    // -----------------------------------------------------
    const moodSubmit = document.getElementById('mood-submit');
    const moodSelect = document.getElementById('mood-select');
    const moodResponse = document.getElementById('mood-response');

    const moodResponses = {
        happy: "Ajoyib! Sizning baxtingiz olamni yoritadi! Katta tabassum! 😁",
        normal: "Yaxshi! Keling, uni yanada a'lo darajaga chiqaramiz! 🚀",
        tired: "Dam olish kerak! Bu yerda bir oz dam olinh va energiyani to'plang! ☕",
        sad: "Hech qachon xafa bo'lmang! Bu website faqat sizning kayfiyatingizni ko'tarish uchun yaratilgan! Kuchli bo'ling! 💪"
    };

    moodSubmit.addEventListener('click', () => {
        const selectedMood = moodSelect.value;
        moodResponse.textContent = moodResponses[selectedMood];
        
        // Qisqa animatsiya uchun klassni qo'shish va olib tashlash
        moodResponse.classList.remove('response-text');
        void moodResponse.offsetWidth; // Force reflow
        moodResponse.classList.add('response-text');
    });
// -----------------------------------------------------
// 3) Virtual Sayohat Bo'limi - LOKAL MANZILLARGA O'ZGARTIRILDI
// -----------------------------------------------------
const locations = [
    { 
        name: "Hotiralar oroli 💖", 
        desc: "Bu orolda baxt va iliqlik hukmron. Eng chiroyli xotiralaringizni eslang va tabassum qiling!🙂", 
        // Manzilni o'zgartirdik
        img: "images/manzil1.jpg" 
    },
    { 
        name: "Doimo tabassum qiling! 🙂", 
        desc: "Doimi tabbasum qiling!. Menga tabbasumingiz yoqadi va men uchun zarur!🙂", 
        // Manzilni o'zgartirdik
        img: "images/manzil2.jpg" 
    },
    { 
        name: "Tungi tokyo ✨", 
        desc: "Shovqinli koʻchalar,mashinalar signali tovushi, juda ajoyib manzara 🌃", 
        // Manzilni o'zgartirdik
        img: "images/manzil3.jpg" 
    },
    { 
        name: "Sakura daraxti ", 
        desc: "Bu daraxt faqat Yaponyada mavjud, va huddi siz meni hayotimni bezayotgandek, bu daraxtlar Yaponyani bezaydilar🌸 ", 
        // Manzilni o'zgartirdik
        img: "images/manzil4.jpg" 
    },
    {
        name: "Arxideya guli ",
        desc: "Men sizga aytmagandim, menga arxideya guli yoqadi, uni xidi va chiroyli gullashi, huddi sizga oʻxshab chiroyli🌸  ",
        // Manzilni o'zgartirdik
        img: "images/manzil5.jpg"
    }
];
// ...




    let currentLocationIndex = 0;
    const locationName = document.getElementById('location-name');
    const locationDescription = document.getElementById('location-description');
    const locationImage = document.getElementById('location-image');
    const nextLocationButton = document.getElementById('next-location');

    function updateLocation() {
        const location = locations[currentLocationIndex];
        
        // Image Fade Animation
        locationImage.style.opacity = 0;
        setTimeout(() => {
            locationName.textContent = location.name;
            locationDescription.textContent = location.desc;
            locationImage.src = location.img;
            locationImage.style.opacity = 1;
            locationImage.style.transform = 'scale(1.05)';
            setTimeout(() => {
                locationImage.style.transform = 'scale(1)';
            }, 500);
        }, 300); // 0.3s transition
    }

    nextLocationButton.addEventListener('click', () => {
        currentLocationIndex = (currentLocationIndex + 1) % locations.length;
        updateLocation();
    });

    // Sayt yuklanganda birinchi manzilni ko'rsatish
    updateLocation();


    // -----------------------------------------------------
    // MURAKKAB CSS SCROLL ANIMATSIYASI (Intersection Observer)
    // -----------------------------------------------------
    const faders = document.querySelectorAll('.scroll-fade-in');

    const appearOptions = {
        threshold: 0.1, // Elementning 10% ko'rinsa
        rootMargin: "0px 0px -100px 0px" // Pastdan 100px qolganda ishga tushir
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('is-visible');
                appearOnScroll.unobserve(entry.target); // Bir marta ishlatilgandan so'ng o'chirish
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

});
