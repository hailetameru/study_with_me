window.addEventListener("DOMContentLoaded", () => {

    // ================================================
    // CHECK IF USER IS LOGGED IN — protects all pages
    // ================================================
    fetch('../PHP/get_user.php')
    .then(res => res.json())
    .then(data => {

        if (data.success) {
            const user = data.user;

            // ---- Update sidebar name ----
            const sidebarName = document.querySelector(".sidebar-profile h4");
            if (sidebarName) sidebarName.textContent = user.name;

            // ---- Update sidebar profile picture ----
            if (user.profile_pic) {
                const sidebarImg = document.querySelector(".sidebar-avatar");
                if (sidebarImg) sidebarImg.src = '../uploads/' + user.profile_pic;
            }

        } else {
            // NOT logged in → send to signin page
            window.location.href = "signin.html";
        }

    })
    .catch(err => {
        console.log("Session check error:", err);
        window.location.href = "signin.html";
    });

    // ================================================
    // THEME — load from localStorage
    // ================================================
    const savedBgColor   = localStorage.getItem("themeBgColor");
    const savedTextColor = localStorage.getItem("themeTextColor");
    const savedFontSize  = localStorage.getItem("themeFontSize");

    if (savedBgColor) {
        const mainArea = document.getElementById("mainArea");
        if (mainArea) mainArea.style.backgroundColor = savedBgColor;
        else document.body.style.backgroundColor = savedBgColor;
    }

    if (savedTextColor) {
        document.querySelectorAll(".theme-text").forEach(el => {
            el.style.color = savedTextColor;
        });
    }

    if (savedFontSize) {
        document.body.style.fontSize = savedFontSize;
    }

    // ================================================
    // LOGOUT BUTTON — on every page
    // ================================================
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.onclick = function () {
            if (confirm("Are you sure you want to log out?")) {
                window.location.href = "../PHP/logout.php";
            }
        };
    }

});
