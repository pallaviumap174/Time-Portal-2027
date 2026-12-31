
// 1. NEW YEAR COUNTDOWN

function updateCountdown() {
    const target = new Date(2027, 0, 1, 0, 0, 0).getTime();
    const now = new Date().getTime();
    const difference = target - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// 2. ENTER 2027 PORTAL

function enterPortal() {
    alert("✨ Welcome to 2027! Your new chapter begins now. ✨");

    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });
}


// 3. SAVE YOUR 2026 MEMORY

function saveMemory() {
    const memory = document.getElementById("memory").value.trim();
    const result = document.getElementById("memory-result");

    if (memory === "") {
        result.textContent = "Please write your special memory first!";
        return;
    }

    try {
        localStorage.setItem("my2026Memory", memory);
        result.textContent = "✨ Your memory is saved on this device!";
        document.getElementById("memory").value = "";
    } catch (error) {
        result.textContent = "Memory could not be saved in this browser.";
    }
}


// 4. RANDOM 2027 INSPIRATION

const wishes = [
    "Believe in yourself. Your possibilities are endless!",
    "New year, new dreams, new opportunities!",
    "Make 2027 the year you create something amazing.",
    "Small steps every day create big changes.",
    "Your future is created by what you do today.",
    "Learn more. Create more. Shine brighter!",
    "Don't wait for the perfect moment. Start today!"
];

function newWish() {
    const randomIndex = Math.floor(Math.random() * wishes.length);

    document.getElementById("wish").textContent =
        wishes[randomIndex];
}


// 5. CREATE YOUR PERSONAL GREETING CARD

function makeCard() {
    const name = document.getElementById("personName").value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("cardName").textContent =
        "Best wishes to " + name + " for an amazing 2027! 💜";

    document.getElementById("greetingCard").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
window.addEventListener("scroll", checkGalleryAudio);
window.addEventListener("resize", checkGalleryAudio);
window.addEventListener("wheel", startWebsiteAudio);
window.addEventListener("touchstart", startWebsiteAudio);

// 6. SHARE YOUR GREETING

async function shareCard() {
    const name = document.getElementById("personName").value.trim();

    if (name === "") {
        alert("First create your card by entering your name!");
        return;
    }

    const message =
        "✨ Happy New Year 2027! ✨\n\n" +
        "Best wishes from " + name + "!\n" +
        "Dream • Create • Shine 💜";

    if (navigator.share) {
        try {
            await navigator.share({
                title: "Happy New Year 2027",
                text: message
            });
        } catch (error) {
            // Sharing cancelled by the visitor.
        }
    } else {
        try {
            await navigator.clipboard.writeText(message);
            alert("Greeting copied! Now share it with your friends.");
        } catch (error) {
            alert(message);
        }
    }
}

function showFireworks() {
    const symbols = ["✨", "🌟", "💜", "🎆", "⭐"];

    for (let i = 0; i < 25; i++) {
        const spark = document.createElement("span");

        spark.className = "firework";
        spark.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        spark.style.left = Math.random() * 100 + "vw";
        spark.style.top = Math.random() * 80 + "vh";

        document.body.appendChild(spark);

        setTimeout(() => spark.remove(), 1500);
    }
}




// BACKGROUND MUSIC
const bgMusic = new Audio("newyear.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.5;

// GALLERY VOICE
const galleryVoice = new Audio("gallery-voice.mp3");
galleryVoice.loop = false;
galleryVoice.volume = 0.8;

let audioStarted = false;
let galleryWasVisible = false;

async function startWebsiteAudio() {
    if (audioStarted) return;

    try {
        await bgMusic.play();
        audioStarted = true;
        checkGalleryAudio();
    } catch (error) {
        console.log("Music blocked:", error);
    }
}

// First click or tap anywhere
document.addEventListener("pointerdown", startWebsiteAudio);

// Keep old Music button working too
function playMusic() {
    startWebsiteAudio();
}

// GALLERY VOICE CONTROL
const gallerySection = document.querySelector("#gallery");


function checkGalleryAudio() {
    if (!gallerySection || !audioStarted) return;

    const rect = gallerySection.getBoundingClientRect();

    const visible =
        rect.top < window.innerHeight * 0.65 &&
        rect.bottom > window.innerHeight * 0.35;

    if (visible && !galleryWasVisible) {
        galleryWasVisible = true;

        // Stop New Year music
        bgMusic.pause();

        // Play only Gallery voice
        galleryVoice.currentTime = 0;
        galleryVoice.play().catch(error => {
            console.log("Gallery voice:", error);
        });
    }

    if (!visible && galleryWasVisible) {
        galleryWasVisible = false;

        // Stop Gallery voice
        galleryVoice.pause();
        galleryVoice.currentTime = 0;

        // Resume New Year music
        bgMusic.play().catch(error => {
            console.log("Background music:", error);
        });
    }
}








// SCROLL REVEAL EFFECT

const sections = document.querySelectorAll("section");

const revealSection = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    revealSection.observe(section);
});

function downloadCard() {
    const card = document.getElementById("greetingCard");

    html2canvas(card, {
        backgroundColor: null,
        scale: 2
    }).then(function(canvas) {

        const link = document.createElement("a");

        link.download = "My-2027-Greeting-Card.png";
        link.href = canvas.toDataURL("image/png");

        link.click();
    });
}


/* CELEBRATION WHEN CARD IS CREATED */

const createButton = document.querySelector(
    'button[onclick="makeCard()"]'
);

if (createButton) {
    createButton.addEventListener("click", function() {
        showFireworks();
    });
}

/* PHOTO LIGHTBOX EFFECT */

const galleryImages = document.querySelectorAll(".memory-photo img");

galleryImages.forEach(function(img) {
    img.style.cursor = "zoom-in";

    img.addEventListener("click", function() {

        const lightbox = document.createElement("div");
        lightbox.className = "photo-lightbox";

        const bigImage = document.createElement("img");
        bigImage.src = img.src;
        bigImage.alt = img.alt;

        const closeButton = document.createElement("button");
        closeButton.className = "lightbox-close";
        closeButton.textContent = "×";

        lightbox.appendChild(bigImage);
        lightbox.appendChild(closeButton);

        document.body.appendChild(lightbox);

        closeButton.addEventListener("click", function() {
            lightbox.remove();
        });

        lightbox.addEventListener("click", function(event) {
            if (event.target === lightbox) {
                lightbox.remove();
            }
        });

        document.addEventListener("keydown", function closeOnEscape(event) {
            if (event.key === "Escape") {
                lightbox.remove();
                document.removeEventListener("keydown", closeOnEscape);
            }
        });
    });
});

/* SCROLL PROGRESS ANIMATION */

window.addEventListener("scroll", function() {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("scrollProgress").style.width =
        progress + "%";

});


/* BACK TO TOP FUNCTION */

const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* SHARE WEBSITE FUNCTION */

async function shareWebsite() {

    const shareData = {
        title: "TIME PORTAL 2027",
        text: "Goodbye 2026, Welcome 2027! ✨ Visit my website:",
        url: window.location.href
    };

    try {

        if (navigator.share) {
            await navigator.share(shareData);
        } else {
            await navigator.clipboard.writeText(
                window.location.href
            );

            alert("Website link copied successfully!");
        }

    } catch (error) {
        console.log("Sharing cancelled or unavailable.");
    }
}
// WELCOME 2027 AUTOMATIC DISPLAY

const welcomeImage = document.getElementById("welcome2027");

function checkNewYear() {
    const newYearTime = new Date(2027, 0, 1, 0, 0, 0);

    if (new Date() >= newYearTime) {
        welcomeImage.hidden = false;
    } else {
        const remaining = newYearTime - new Date();

        setTimeout(checkNewYear, remaining);
    }
}

checkNewYear();