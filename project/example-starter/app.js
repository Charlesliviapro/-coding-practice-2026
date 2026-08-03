document.getElementById('demo-btn').addEventListener('click', function() {
    const outputArea = document.getElementById('output-area');
    outputArea.textContent = 'Button clicked! Time: ' + new Date().toLocaleTimeString();
});
