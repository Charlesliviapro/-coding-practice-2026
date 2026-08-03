// Initialize the practice hub
function initializePracticeHub() {
    updateFooterYear();
    setupStartButton();
    displayWelcomeMessage();
}

// Update footer with current year
function updateFooterYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = `Practice Hub ${currentYear}`;
    }
}

// Setup the start button functionality
function setupStartButton() {
    const startBtn = document.getElementById('start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', handleStartAction);
    }
}

// Handle start button click
function handleStartAction() {
    const welcomeMessage = 'Ready to start coding? Add your first project in the project/ folder!';
    showNotification(welcomeMessage);
}

// Display welcome message in console
function displayWelcomeMessage() {
    const asciiArt = `
    ╔═══════════════════════════════════╗
    ║   Coding Practice Hub 2026       ║
    ║   Ready for your next challenge   ║
    ╚═══════════════════════════════════╝
    `;
    console.log(asciiArt);
    console.log('📚 Tip: Check the project/ folder to add new exercises');
}

// Simple notification system
function showNotification(message) {
    alert(message);
    console.log(`[Notification]: ${message}`);
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePracticeHub);
} else {
    initializePracticeHub();
}
