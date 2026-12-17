
/* =====================================
   SGRY-CLIPS
   Main Frontend JavaScript
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const videoUrl = document.getElementById("videoUrl");
    const pasteBtn = document.getElementById("pasteBtn");
    const generateBtn = document.getElementById("generateBtn");

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    // MOBILE NAVIGATION

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }

    // PASTE VIDEO URL

    if (pasteBtn && videoUrl) {

        pasteBtn.addEventListener("click", async () => {

            try {

                const text = await navigator.clipboard.readText();

                if (!text.trim()) {
                    alert("Clipboard is empty.");
                    return;
                }

                videoUrl.value = text.trim();

            } catch (error) {

                videoUrl.focus();

                alert(
                    "Please paste your video URL manually."
                );

            }

        });

    }

    // VIDEO URL VALIDATION

    function isValidUrl(value) {

        try {

            const url = new URL(value);

            return (
                url.protocol === "https:" &&
                (
                    url.hostname === "youtube.com" ||
                    url.hostname === "www.youtube.com" ||
                    url.hostname === "m.youtube.com" ||
                    url.hostname === "youtu.be"
                )
            );

        } catch (error) {

            return false;

        }

    }

    // GENERATE BUTTON

    if (generateBtn && videoUrl) {

        generateBtn.addEventListener("click", () => {

            const url = videoUrl.value.trim();

            if (!url) {

                alert("Please paste a video URL first.");

                videoUrl.focus();

                return;

            }

            if (!isValidUrl(url)) {

                alert("Please enter a valid HTTPS YouTube URL.");

                videoUrl.focus();

                return;

            }

            // Backend processing will be connected later.
            // No fake processing result is shown.

            const target = new URL(
                "create-project.html",
                window.location.href
            );

            target.searchParams.set("source", "youtube");

            target.searchParams.set("url", url);

            window.location.href = target.href;

        });

    }

    // SMOOTH SCROLL

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

    console.log("SGRY-CLIPS frontend initialized.");

});
