const scrollButton = document.querySelector("#start-button");
let activeScroll = false;
let documentHeight = document.documentElement.scrollHeight;
console.log(documentHeight);
let viewportHeight = window.innerHeight;
const maxScrollY = documentHeight - viewportHeight;
console.log(viewportHeight);
let myInterval;

function scrollDown() {
    window.scrollBy(0, 10);

    if (window.scrollY >= sizeReachedPageBottom) {
        clearInterval(myInterval);
        activeScroll = false;
    }
}

scrollButton.addEventListener("click", () => {
    if (activeScroll === false) {
        activeScroll = true;
        myInterval = setInterval(scrollDown, 20);
    }
});
