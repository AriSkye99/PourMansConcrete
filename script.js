const images = [...document.querySelectorAll(".expandable")];
let currentIndex = 0;
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeButton = document.getElementById("close-lightbox");

document.querySelectorAll(".expandable").forEach(image => {
    image.addEventListener("click", () => {
        currentIndex = images.indexOf(image);
lightboxImage.src = image.src;
        lightbox.classList.add("active");
    });
});

closeButton.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }
});
document.getElementById("next-image").onclick = () => {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImage.src = images[currentIndex].src;
};

document.getElementById("prev-image").onclick = () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImage.src = images[currentIndex].src;
};