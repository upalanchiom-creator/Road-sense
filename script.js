// Theme changing functionality

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("light");
    });
}

// Welcome message

console.log("Welcome to RoadSense Project");

// Display current year in console

let currentYear = new Date().getFullYear();

console.log("Current Year:", currentYear);