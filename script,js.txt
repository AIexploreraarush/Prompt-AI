
/* ==================================
   PROMPT AI - WEBSITE CONFIGURATION
================================== */

// CHANGE THESE TWO VALUES:

const GITHUB_USERNAME = "AIexploreraarush";
const REPOSITORY_NAME = "Prompt-AI";

// APK file name uploaded to GitHub Releases
const APK_FILENAME = "PromptAI.apk";

// App version displayed on the website
const APP_VERSION = "Latest Release";


/* ==================================
   DOWNLOAD CONFIGURATION
================================== */

const downloadButton =
    document.getElementById("downloadButton");

const downloadStatus =
    document.getElementById("downloadStatus");

const versionText =
    document.getElementById("versionText");

const downloadURL =
    `https://github.com/${GITHUB_USERNAME}/${REPOSITORY_NAME}/releases/latest/download/${APK_FILENAME}`;

versionText.textContent = APP_VERSION;

downloadButton.href = downloadURL;


/* ==================================
   DOWNLOAD BUTTON
================================== */

downloadButton.addEventListener("click", function(event) {

    if (
        GITHUB_USERNAME === "YOUR_GITHUB_USERNAME" ||
        REPOSITORY_NAME === "YOUR_REPOSITORY_NAME"
    ) {
        event.preventDefault();

        downloadStatus.textContent =
            "Please configure your GitHub repository first.";

        return;
    }

    downloadStatus.textContent =
        "Your Prompt AI download is opening...";

});


/* ==================================
   MOBILE NAVIGATION
================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.querySelector(".nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";

});


/* Close mobile menu after clicking a link */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

    });

});


/* ==================================
   FOOTER YEAR
================================== */

const footerYear = document.querySelector(".footer-bottom");

footerYear.textContent =
    `© ${new Date().getFullYear()} Prompt AI. All rights reserved.`;
