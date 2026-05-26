// Function for the login button
const loginBtn = document.getElementById('loginBtn');

loginBtn.addEventListener('click', function() {
    alert("Welcome to StudyWithMe! Ready to start?");
});

// Logs to check everything is working
console.log("Balanced layout with photo 1.jpg is ready.");

loginBtn.onclick = function() {
    // This connects your welcome page to the login page
    window.location.href = "login.html";
};
document.getElementById('logoutBtn').onclick = () => {
    let result = confirm("Are you sure you want to log out?");
    if (result) {
        // This clears the screen and says goodbye
        document.body.innerHTML = "<h1 style='text-align:center; margin-top:20%; color:#431f4d;'>Logged Out. You can close the tab now.</h1>";
        
        // Try to close the window (only works if opened by JS, but good to have)
        setTimeout(() => { window.close(); }, 2000);
    }
};