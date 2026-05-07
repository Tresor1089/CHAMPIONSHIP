gsap.registerPlugin(ScrollTrigger);

// HERO SLIDER AUTO
let slides = document.querySelectorAll(".hero-slide");
let index = 0;

setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}, 4000);

// ANIMATION HERO
gsap.from(".hero-content", {
    y: 80,
    opacity: 0,
    duration: 1
});

// SCROLL ANIMATION
gsap.utils.toArray("section").forEach(section => {
    gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
            trigger: section,
            start: "top 85%"
        }
    });
});

// COUNTDOWN
let countdown = document.getElementById("countdown");
let target = new Date("July 1, 2026").getTime();

setInterval(() => {
    let now = new Date().getTime();
    let diff = target - now;

    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    countdown.innerHTML = days + " jours restants";
}, 1000);
let total = 1024;

// Exemple (plus tard ça viendra d'une base de données)
let inscrits = 287;

// Calcul %
let percent = Math.floor((inscrits / total) * 100);

// Injection HTML
document.getElementById("progress-text").innerHTML =
    percent + "% des places occupées (" + inscrits + "/" + total + ")";
	document.getElementById("progress-fill").style.width = percent + "%";
	let message = "";

if (percent < 50) {
    message = "Places encore disponibles";
} else if (percent < 80) {
    message = "⚠️ Ça se remplit vite";
} else {
    message = "🔥 Presque complet !";
}

document.getElementById("progress-text").innerHTML += "<br>" + message;
const faqItems =
document.querySelectorAll(".faq-box");

faqItems.forEach(item => {

    const question =
    item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});