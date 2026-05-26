// ---- PROFILE PICTURE ----
const fileInput = document.getElementById("fileInput");
const profileDisplay = document.getElementById("profileDisplay");
const changeText = document.getElementById("changeText");

profileDisplay.addEventListener("click", () => fileInput.click());
changeText.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('action', 'upload_pic');
    formData.append('profile_pic', file);

    fetch('../PHP/settings.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.text())
    .then(response => {
        if (response.startsWith('success:')) {
            const filename = response.split(':')[1];
            profileDisplay.src = '../uploads/' + filename;

            const sidebarImg = document.querySelector(".sidebar-avatar");
            if (sidebarImg) sidebarImg.src = '../uploads/' + filename;

            alert("✅ Profile picture updated!");
        } else {
            alert("Error: " + response.replace('error:', ''));
        }
    });
});

// ---- SAVE PROFILE ----
function saveProfile() {
    const name = document.getElementById("nameInput").value.trim();
    const p1   = document.getElementById("p1").value;
    const p2   = document.getElementById("p2").value;

    if (name === "") {
        alert("Please enter a name.");
        return;
    }

    // Update name
    const nameData = new FormData();
    nameData.append('action', 'update_name');
    nameData.append('name', name);

    fetch('../PHP/settings.php', {
        method: 'POST',
        body: nameData
    })
    .then(res => res.text())
    .then(response => {
        if (response === 'success') {
            const sidebarName = document.querySelector(".sidebar-profile h4");
            if (sidebarName) sidebarName.textContent = name;
        }
    });

    // Update password if filled
    if (p1 !== "" || p2 !== "") {
        if (p1 !== p2) {
            alert("Passwords do not match!");
            return;
        }

        const passData = new FormData();
        passData.append('action', 'update_password');
        passData.append('password1', p1);
        passData.append('password2', p2);

        fetch('../PHP/settings.php', {
            method: 'POST',
            body: passData
        })
        .then(res => res.text())
        .then(response => {
            if (response === 'success') {
                alert("✅ Password updated!");
            } else {
                alert("Error: " + response.replace('error:', ''));
            }
        });
    }

    // Update gender
    const gender = document.querySelector('input[name="gender"]:checked');
    if (gender) {
        const genderData = new FormData();
        genderData.append('action', 'update_gender');
        genderData.append('gender', gender.value || 'Male');

        fetch('../PHP/settings.php', {
            method: 'POST',
            body: genderData
        });
    }

    alert("✅ Profile updated successfully!");
}

// ---- SAVE THEME (keep in localStorage) ----
function saveTheme() {
    const textColor = document.getElementById("textColorSelect").value;
    const bgColor   = document.getElementById("bgColorSelect").value;
    const fontSize  = document.getElementById("sizeSlider").value + "px";

    localStorage.setItem("themeTextColor", textColor);
    localStorage.setItem("themeBgColor", bgColor);
    localStorage.setItem("themeFontSize", fontSize);

    document.getElementById("mainArea").style.backgroundColor = bgColor;
    document.querySelectorAll(".theme-text").forEach(el => {
        el.style.color = textColor;
    });
    document.body.style.fontSize = fontSize;

    alert("✅ Theme applied!");
}

// ---- LOAD USER INFO FROM DATABASE ----
window.addEventListener("DOMContentLoaded", () => {
    fetch('../PHP/get_user.php')
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            const user = data.user;

            // Fill name input
            document.getElementById("nameInput").value = user.name;

            // Update sidebar name
            const sidebarName = document.querySelector(".sidebar-profile h4");
            if (sidebarName) sidebarName.textContent = user.name;

            // Load profile picture
            if (user.profile_pic) {
                profileDisplay.src = '../uploads/' + user.profile_pic;
                const sidebarImg = document.querySelector(".sidebar-avatar");
                if (sidebarImg) sidebarImg.src = '../uploads/' + user.profile_pic;
            }

            // Set gender radio
            if (user.gender) {
                const radios = document.querySelectorAll('input[name="gender"]');
                radios.forEach(radio => {
                    if (radio.nextSibling.textContent.trim() === user.gender) {
                        radio.checked = true;
                    }
                });
            }
        } else {
            window.location.href = "login.html";
        }
    });

    // Load theme from localStorage
    const savedBgColor   = localStorage.getItem("themeBgColor");
    const savedTextColor = localStorage.getItem("themeTextColor");
    const savedFontSize  = localStorage.getItem("themeFontSize");

    if (savedBgColor) {
        document.getElementById("mainArea").style.backgroundColor = savedBgColor;
        document.getElementById("bgColorSelect").value = savedBgColor;
    }
    if (savedTextColor) {
        document.querySelectorAll(".theme-text").forEach(el => el.style.color = savedTextColor);
        document.getElementById("textColorSelect").value = savedTextColor;
    }
    if (savedFontSize) {
        document.body.style.fontSize = savedFontSize;
        document.getElementById("sizeSlider").value = parseInt(savedFontSize);
    }
});