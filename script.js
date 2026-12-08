
const openButton = document.getElementById("openButton");
const opening = document.getElementById("opening");
const mainInvitation = document.getElementById("mainInvitation");

const weddingAudio = document.getElementById("weddingAudio");
const musicToggle = document.getElementById("musicToggle");

let invitationOpened = false;

// Background music volume
weddingAudio.volume = 0.15;


// Update sound button
function updateMusicButton() {
    if (weddingAudio.paused) {
        musicToggle.textContent = "🔇";
        musicToggle.setAttribute("aria-label", "Turn sound on");
        musicToggle.title = "Sound off";
    } else {
        musicToggle.textContent = "🔊";
        musicToggle.setAttribute("aria-label", "Turn sound off");
        musicToggle.title = "Sound on";
    }
}


// First page animation
window.addEventListener("load", function () {
    opening.classList.add("animate");
});


// Sound ON / OFF button
musicToggle.addEventListener("click", function () {

    if (weddingAudio.paused) {
        weddingAudio.play().then(function () {
            updateMusicButton();
        }).catch(function (error) {
            console.log("Audio could not play:", error);
        });

    } else {
        weddingAudio.pause();
        updateMusicButton();
    }

});


// Open the invitation
openButton.addEventListener("click", function () {

    opening.classList.add("hide");
    mainInvitation.classList.add("show");

    invitationOpened = true;

    // Show the sound button
    musicToggle.style.display = "flex";

    // Start background music
    weddingAudio.play().then(function () {
        updateMusicButton();
    }).catch(function () {
        updateMusicButton();
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    startTextAnimation();

});


// Keep the sound button updated
weddingAudio.addEventListener("play", function () {
    if (invitationOpened) {
        updateMusicButton();
    }
});

weddingAudio.addEventListener("pause", function () {
    if (invitationOpened) {
        updateMusicButton();
    }
});


// Scroll-based text animation
function startTextAnimation() {

    const revealElements =
        document.querySelectorAll(".reveal-text");

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

}
