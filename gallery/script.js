console.log("JavaScript is connected!");
let images = document.querySelectorAll(".photo img");

let lightBoxContainer = document.getElementById("lightBoxContainer");
let lightBoxImage = document.getElementById("lightBoxImage");

let closeBtn = document.getElementById("closeBtn");
let prevBtn = document.getElementById("prevBtn");
let nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

// Open lightbox
images.forEach((image, index) => {
    image.addEventListener("click", function() {
        currentIndex = index;
        lightBoxImage.src = images[currentIndex].src;
        lightBoxContainer.style.display = "flex";
    });
});

// Close lightbox
closeBtn.addEventListener("click", function() {
    lightBoxContainer.style.display = "none";
});

// Previous image
prevBtn.addEventListener("click", function() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    lightBoxImage.src = images[currentIndex].src;
});

// Next image
nextBtn.addEventListener("click", function() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    lightBoxImage.src = images[currentIndex].src;
});
