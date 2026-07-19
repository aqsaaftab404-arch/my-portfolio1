// Dark Mode Toggle
const darkModeBtn = document.getElementById('dark-mode-btn');
const body = document.body;

darkModeBtn.addEventListener('click', function() {
    body.classList.toggle('dark-mode');
    
    // Update button emoji
    if (body.classList.contains('dark-mode')) {
        darkModeBtn.textContent = '☀️';
    } else {
        darkModeBtn.textContent = '🌙';
    }
});

// Fetch API Data
const fetchBtn = document.getElementById('fetch-btn');
const quoteDisplay = document.getElementById('quote-display');

fetchBtn.addEventListener('click', function() {
    quoteDisplay.textContent = 'Loading...';
    
    fetch('https://api.quotable.io/random')
        .then(response => response.json())
        .then(data => {
            quoteDisplay.textContent = `"${data.content}" — ${data.author}`;
        })
        .catch(error => {
            quoteDisplay.textContent = 'Sorry, could not load the quote. Please try again later.';
            console.log('Error:', error);
        });
});
