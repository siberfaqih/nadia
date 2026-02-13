document.addEventListener('DOMContentLoaded', () => {
    // Target Date: Feb 14, 2026
    const targetDate = new Date('February 14, 2026 00:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            document.getElementById('countdown').classList.add('hidden');
            document.getElementById('birthday-message').classList.remove('hidden');
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }

    // Update every second
    setInterval(updateCountdown, 1000);
    
    // Initial call
    updateCountdown();
});

// --- YouTube Music Player Configuration ---
let player;
let isPlaying = false;

// This function creates an <iframe> (and YouTube player) after the API code downloads.
window.onYouTubeIframeAPIReady = function() {
    player = new YT.Player('player', {
        height: '0',
        width: '0',
        videoId: 'ib8DHcaTFag', // Blessing (Anugerah) - Indonesian ver
        playerVars: {
            'autoplay': 0, 
            'controls': 0,
            'loop': 1,
            'playlist': 'ib8DHcaTFag' // Required for loop to work
        },
        events: {
            'onReady': onPlayerReady
        }
    });
};

function onPlayerReady(event) {
    const musicBtn = document.getElementById('music-control');
    const musicIcon = document.getElementById('music-icon');
    
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            player.pauseVideo();
            musicIcon.innerText = '🎵'; // Stopped state
            musicBtn.classList.remove('animate-pulse', 'ring-4', 'ring-brand-accent/30');
        } else {
            player.playVideo();
            musicIcon.innerText = '🎼'; // Playing state
            musicBtn.classList.add('animate-pulse', 'ring-4', 'ring-brand-accent/30');
        }
        isPlaying = !isPlaying;
    });
}

// Load the IFrame Player API code asynchronously.
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);