const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");

hamburger.addEventListener("click", () => {
    sidebar.classList.toggle("active");
});


document.addEventListener("click", (e) => {
    if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        sidebar.classList.remove("active");
    }
});


document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        sidebar.classList.remove("active");
    }
});



window.addEventListener("scroll", () => {
    const hero = document.querySelector(".hero");
    let scrollPosition = window.pageYOffset;
    hero.style.backgroundPositionY = scrollPosition * 0.5 + "px";
});



const video = document.getElementById("featuredVideo");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            video.play();
        } else {
            video.pause();
        }
    });
}, { threshold: 0.5 });

observer.observe(video);



const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.backgroundColor = "#aaa";
    });

    card.addEventListener("mouseleave", () => {
        card.style.backgroundColor = "lightgray";
    });
});



const sections = document.querySelectorAll("section");
let currentSection = 0;

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
        currentSection = Math.min(currentSection + 1, sections.length - 1);
        sections[currentSection].scrollIntoView({ behavior: "smooth" });
    }

    if (e.key === "ArrowUp") {
        currentSection = Math.max(currentSection - 1, 0);
        sections[currentSection].scrollIntoView({ behavior: "smooth" });
    }
});



const revealElements = document.querySelectorAll("section");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.2 });

revealElements.forEach(el => {
    el.classList.add("reveal");
    revealObserver.observe(el);
});