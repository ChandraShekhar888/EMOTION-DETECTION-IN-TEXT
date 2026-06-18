// script.js

function detectEmotion() {
    const text = document.getElementById('textInput').value.toLowerCase();
    const result = document.getElementById('result');

    const emotions = {
        happy: ['happy', 'joy', 'smile', 'glad'],
        sad: ['sad', 'cry', 'unhappy', 'down'],
        angry: ['angry', 'mad', 'furious', 'rage'],
        love: ['love', 'heart', 'affection', 'like'],
        surprised: ['surprised', 'shocked', 'amazed', 'astonished']
    };

    const emojis = {
        happy: '😊',
        sad: '😢',
        angry: '😡',
        love: '❤️',
        surprised: '😲'
    };

    let detectedEmotion = 'neutral';

    for (const [emotion, keywords] of Object.entries(emotions)) {
        if (keywords.some(keyword => text.includes(keyword))) {
            detectedEmotion = emotion;
            break;
        }
    }

    result.innerText = `Detected Emotion: ${detectedEmotion} ${emojis[detectedEmotion] || '😐'}`;

    generateEmojiRain(emojis[detectedEmotion] || '😐');
}

function generateEmojiRain(emoji) {
    const emojiRain = document.getElementById('emojiRain');
    emojiRain.innerHTML = '';

    for (let i = 0; i < 50; i++) {
        const span = document.createElement('span');
        span.className = 'emoji';
        span.innerText = emoji;
        span.style.left = Math.random() * 100 + 'vw';
        span.style.animationDuration = Math.random() * 3 + 2 + 's';

        emojiRain.appendChild(span);

        setTimeout(() => {
            span.remove();
        }, 5000);
    }
}
