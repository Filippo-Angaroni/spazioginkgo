const imgsButton = document.querySelectorAll(".gallery-trigger");
const gallerySection = document.querySelector(".imgs-gallery-section");
const galleryContainer = document.querySelector(".imgs-gallery-container");
const galleryDots = document.querySelector(".imgs-gallery-dots");

let currentIndexPhoto = 0;

function closeGallery() {
    galleryContainer.scroll(0, 0);
    gallerySection.classList.remove("is-open");
    galleryContainer.innerHTML = "";
    galleryDots.innerHTML = "";
    currentIndexPhoto = 0;
}

function showGallery(element) {
    gallerySection.classList.add("is-open");

    const imgs = element.dataset.images.split(',');

    for (let i = 0; i < imgs.length; i++) {

        const imgElement = `
            <img class="imgs-gallery-img" src="${imgs[i]}">
        `
        galleryContainer.innerHTML += imgElement;

        const className = i === 0 ? "imgs-gallery-dot primary-transform-scale is-selected" : "imgs-gallery-dot primary-transform-scale";

        const galleryDotElement = `
            <button type="button" class="${className}" onclick="changeGalleryPhoto(${i})"></button>
        `;

        galleryDots.innerHTML += galleryDotElement;
    }

}

function changeDot(index) {
    galleryDots.children[currentIndexPhoto].classList.remove("is-selected");
    currentIndexPhoto = index;
    galleryDots.children[currentIndexPhoto].classList.add("is-selected");
}

function changeGalleryPhoto(index){

    galleryContainer.children[index].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
    });

    changeDot(index);

}

function scrollGallery(direction) {
    let index = 0;

    if (direction === "left" && currentIndexPhoto > 0) {
        index = -1;
    } else if (direction === "right" && currentIndexPhoto < galleryContainer.children.length) {
        index = 1;
    }

    changeGalleryPhoto(currentIndexPhoto + index);

}

imgsButton.forEach((element) => {
    element.addEventListener("click", (event) => {
        showGallery(element);
    })
});

gallerySection.addEventListener("click", (event) => {
    if (event.target === gallerySection) {
        closeGallery();
    }
});

galleryContainer.addEventListener("scroll", (event) => {

    if (galleryContainer.children.length === 0) {
        return; 
    }

    const scrollWidth = galleryContainer.scrollWidth;
    const currentScroll = galleryContainer.scrollLeft;

    const oneScrollWidth = scrollWidth / galleryContainer.children.length;

    const index = Math.round(currentScroll / oneScrollWidth);

    if (currentIndexPhoto != index) {

        changeDot(index);
    }


})