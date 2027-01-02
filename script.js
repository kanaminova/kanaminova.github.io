function openArt(image) {
    document.getElementById("lightbox-image").src = image.src;
    document.getElementById("art-lightbox").style.display = "flex";
}

function closeArt() {
    document.getElementById("art-lightbox").style.display = "none";
}