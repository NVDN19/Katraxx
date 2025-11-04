const audio = document.querySelector('#Katraxx');

const playButton = document.querySelector('#playButton');
const pauseButton = document.querySelector('#pauseButton');
const forwardButton = document.querySelector('#forwardButton');
const rewindButton = document.querySelector('#rewindButton');

const fileInput = document.querySelector('#fileInput');
const songTitle = document.querySelector('#songTitle');

playButton.addEventListener('click', () => {
    audio.play();
});

pauseButton.addEventListener('click', () => {
    audio.pause();
});

forwardButton.addEventListener('click', () => {
    audio.currentTime += 10;
});

rewindButton.addEventListener('click', () => {
    audio.currentTime -= 10;
});

fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];

    if (file) {
        const fileURL = URL.createObjectURL (file);
        audio.src = fileURL; 

        songTitle.textContent = file.name;
    }
})