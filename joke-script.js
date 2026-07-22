// Joke Generator Script
let currentJoke = null;
let jokeCount = 0;
let selectedCategory = 'all';

const getJokeBtn = document.getElementById('getJokeBtn');
const shareBtn = document.getElementById('shareBtn');
const jokeText = document.getElementById('jokeText');
const jokePunchline = document.getElementById('jokePunchline');
const jokeType = document.getElementById('jokeType');
const jokeCountDisplay = document.getElementById('jokeCount');
const filterButtons = document.querySelectorAll('.filter-btn');

// Category mapping for different APIs
const categoryMap = {
    'all': 'general',
    'general': 'general',
    'programming': 'programming',
    'knock-knock': 'knock-knock'
};

// Filter buttons
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        selectedCategory = button.getAttribute('data-filter');
        jokeText.textContent = 'Klicka på "Hämta Skämt" för att börja!';
        jokePunchline.textContent = '';
    });
});

// Fetch joke from API
getJokeBtn.addEventListener('click', () => {
    getRandomJoke();
});

// Share joke
shareBtn.addEventListener('click', () => {
    if (currentJoke) {
        const text = currentJoke.setup ? `${currentJoke.setup} - ${currentJoke.delivery}` : currentJoke.joke;
        if (navigator.share) {
            navigator.share({
                title: 'ARTBYSK Skämt',
                text: text
            });
        } else {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Skämtet kopierades till urklipp!');
        }
    }
});

async function getRandomJoke() {
    getJokeBtn.disabled = true;
    jokeText.innerHTML = '<span class="loading">⏳ Hämtar skämt...</span>';
    jokePunchline.textContent = '';
    
    try {
        let joke = null;
        
        if (selectedCategory === 'all' || selectedCategory === 'general') {
            // Using Official Joke API
            const response = await fetch('https://official-joke-api.appspot.com/random_joke');
            if (response.ok) {
                joke = await response.json();
            }
        } else if (selectedCategory === 'programming') {
            // Programming jokes
            const response = await fetch('https://official-joke-api.appspot.com/jokes/programming/random');
            if (response.ok) {
                const jokes = await response.json();
                joke = Array.isArray(jokes) ? jokes[0] : jokes;
            }
        } else if (selectedCategory === 'knock-knock') {
            // Knock knock jokes
            const response = await fetch('https://official-joke-api.appspot.com/jokes/knock-knock/random');
            if (response.ok) {
                const jokes = await response.json();
                joke = Array.isArray(jokes) ? jokes[0] : jokes;
            }
        }
        
        if (joke) {
            currentJoke = joke;
            displayJoke(joke);
            jokeCount++;
            jokeCountDisplay.textContent = jokeCount;
        } else {
            jokeText.textContent = 'Kunde inte hämta skämt. Försök igen!';
            jokePunchline.textContent = '';
        }
    } catch (error) {
        console.error('Error:', error);
        jokeText.textContent = 'Fel vid hämtning av skämt. Kontrollera din internetanslutning!';
        jokePunchline.textContent = '';
    } finally {
        getJokeBtn.disabled = false;
    }
}

function displayJoke(joke) {
    // Determine joke type
    const type = joke.type ? joke.type.toUpperCase() : 'GENERAL';
    jokeType.textContent = type;
    
    // Display joke
    if (joke.setup && joke.delivery) {
        // Two-part joke
        jokeText.textContent = joke.setup;
        setTimeout(() => {
            jokePunchline.textContent = joke.delivery;
        }, 2000);
    } else {
        // Single-part joke
        jokeText.textContent = joke.joke || 'Inget skämt hittades';
        jokePunchline.textContent = '';
    }
}

// Auto-load a joke on page load
window.addEventListener('load', () => {
    // Optionally load a joke automatically
    // getRandomJoke();
});