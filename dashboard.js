// Load user info from PHP session
window.addEventListener("DOMContentLoaded", function() {
    fetch('../PHP/get_user.php')
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            const name = data.user.name.toUpperCase();
            document.getElementById('greetingName').innerText = "HELLO, " + name + "!";
            document.getElementById('sidebarName').innerText = data.user.name;

            // load profile picture if saved
            if (data.user.profile_pic) {
                const img = document.querySelector('.sidebar-avatar');
                if (img) img.src = '../uploads/' + data.user.profile_pic;
            }
        } else {
            // Not logged in — go back to login
            window.location.href = "login.html";
        }
    })
    .catch(err => {
        console.log("Error loading user:", err);
    });
});