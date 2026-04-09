// Mengambil elemen-elemen yang dibutuhkan
const audio = document.getElementById('myAudio');
const video = document.getElementById('localVideo');
const image = document.getElementById('myImage');
const youtubeContainer = document.getElementById('Vidio-yt');

// Alert untuk Audio saat ditekan play
audio.onplay = function() {
    alert("Mendengarkan melodi dari Pharloom...");
};

// Alert untuk Video Lokal saat ditekan play
video.onplay = function() {
    alert("SHAW! HORNET VS Grand Mother Silk");
};

// Alert untuk Gambar saat diklik
image.addEventListener('click', function() {
    alert('Git Gud! Ini Namanya Hornet.');
});

// Alert untuk Kontainer YouTube saat diklik
youtubeContainer.addEventListener('click', function() {
    alert('Shaw!.');
});