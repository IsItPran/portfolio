// Discourage casual image downloading
document.addEventListener("contextmenu", function (event) {
    if (event.target.closest("img")) {
        event.preventDefault();
    }
});