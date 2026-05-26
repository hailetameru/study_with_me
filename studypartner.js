// Function to update the chat name on the right
function changeChat(name) {
    const chatDisplay = document.getElementById('active-chat-name');
    chatDisplay.innerText = name;
}

// Function to handle sidebar button clicks
function navAlert(pageName) {
    alert("Navigating to: " + pageName);
}
