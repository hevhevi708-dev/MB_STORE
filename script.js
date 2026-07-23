// Show / Hide Phone Numbers
function toggleSIM() {
    const sims = document.getElementById("sims");

    if (sims.style.display === "block") {
        sims.style.display = "none";
    } else {
        sims.style.display = "block";
    }
}

// Hide phone list when clicking outside
document.addEventListener("click", function (e) {

    const phone = document.querySelector(".phone");
    const sims = document.getElementById("sims");

    if (!phone.contains(e.target)) {
        sims.style.display = "none";
    }

});

// Fade-in animation when page loads
window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {
        document.body.style.transition = "opacity 1s";
        document.body.style.opacity = "1";
    }, 100);

});