document.getElementById('registerForm').onsubmit = function(event) {
    event.preventDefault();

    const formData = new FormData(this);

    fetch('../PHP/register.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.text())
    .then(response => {
        if (response === 'success') {
            alert("Account registered! Welcome to StudyWithMe.");
            window.location.href = "dashboard.html";
        } else {
            const msg = response.replace('error:', '');
            alert("Error: " + msg);
        }
    });
};

const signInBtn = document.querySelector('.sign-in-btn');
signInBtn.onclick = function() {
    window.location.href = "dashboard.html";
};