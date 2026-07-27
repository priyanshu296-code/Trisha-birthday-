const openLetterBtn = document.getElementById("openLetterBtn");

if (openLetterBtn) {
    openLetterBtn.addEventListener("click", function () {
        window.location.href = "latter.html";
    });
}
const message = "You are the most special person in my life, Mommy ";
let index = 0;

function typeMessage() {
    const typingMessage = document.getElementById("typingMessage");

    if (typingMessage && index < message.length) {
        typingMessage.innerHTML += message.charAt(index);
        index++;

        setTimeout(typeMessage, 80);
    }
}

if (document.getElementById("typingMessage")) {
    typeMessage();
}