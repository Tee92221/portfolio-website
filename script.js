document.addEventListener("DOMContentLoaded", function () {
    console.log("Portfolio loaded successfully");

    const header = document.querySelector("header");

    header.addEventListener("click", function () {
        header.style.backgroundColor = "#1d4ed8";
        header.style.transition = "0.5s";
    });
});