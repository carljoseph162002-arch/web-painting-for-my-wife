
/* WELCOME SCREEN */

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

// YES BUTTON

function sayYes() {
    showScreen("yesScreen");
}

// NO BUTTON

function sayNo() {
    showScreen("noScreen");
}

// BACK BUTTON

function goBack() {
    showScreen("welcomeScreen");
}

// NEXT BUTTON

function openWebsite() {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("mainWebsite").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* PAINTING GALLERY */

const upload = document.getElementById("upload");
const mainPainting = document.getElementById("mainPainting");
const galleryImages = document.getElementById("galleryImages");

function changePainting(src) {
    mainPainting.style.opacity = "0";

    setTimeout(() => {
        mainPainting.src = src;
        mainPainting.style.opacity = "1";
    }, 200);
}

upload.addEventListener("change", function(event) {

    const files = Array.from(event.target.files);

    files.forEach(file => {

        if (!file.type.startsWith("image/")) return;

        const imageURL = URL.createObjectURL(file);

        const thumbnail = document.createElement("img");

        thumbnail.src = imageURL;
        thumbnail.className = "thumbnail";
        thumbnail.alt = "Uploaded photo";

        thumbnail.onclick = function() {
            changePainting(imageURL);
        };

        galleryImages.appendChild(thumbnail);
    });

    upload.value = "";
});
