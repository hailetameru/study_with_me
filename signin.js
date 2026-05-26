// ===== SHOW / HIDE PASSWORD =====
const toggleEye = document.getElementById('toggleEye');
const passwordInput = document.getElementById('signinPassword');

toggleEye.addEventListener('click', function () {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleEye.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleEye.textContent = '👁️';
    }
});

// ===== SIGN IN FORM — CONNECT TO DATABASE =====
document.getElementById('signinForm').onsubmit = function (event) {
    event.preventDefault();

    const email    = document.getElementById('signinEmail').value.trim();
    const password = document.getElementById('signinPassword').value.trim();
    const errorBox = document.getElementById('errorBox');
    const errorMsg = document.getElementById('errorMsg');
    const submitBtn = document.getElementById('submitBtn');

    // Hide old error
    errorBox.style.display = 'none';

    // Basic check
    if (email === '' || password === '') {
        errorMsg.textContent = 'Please fill in all fields.';
        errorBox.style.display = 'block';
        return;
    }

    // Disable button while loading
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';

    // Send to PHP
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    fetch('../PHP/login.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.text())
    .then(response => {
        if (response.trim() === 'success') {
            // ✅ Go to dashboard
            window.location.href = 'dashboard.html';
        } else {
            // ❌ Show error message
            const msg = response.replace('error:', '').trim();
            errorMsg.textContent = msg || 'Invalid email or password.';
            errorBox.style.display = 'block';

            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign In';
        }
    })
    .catch(err => {
        errorMsg.textContent = 'Connection error. Please try again.';
        errorBox.style.display = 'block';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign In';
    });
};
