from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Emotion detection logic
def detect_emotion(text):
    text = text.lower()

    emotions = {
        'happy': ['happy', 'joy', 'smile', 'glad'],
        'sad': ['sad', 'cry', 'unhappy', 'down'],
        'angry': ['angry', 'mad', 'furious', 'rage'],
        'love': ['love', 'heart', 'affection', 'like'],
        'surprised': ['surprised', 'shocked', 'amazed', 'astonished']
    }

    emojis = {
        'happy': '😊',
        'sad': '😢',
        'angry': '😡',
        'love': '❤️',
        'surprised': '😲'
    }

    detected_emotion = 'neutral'

    for emotion, keywords in emotions.items():
        if any(keyword in text for keyword in keywords):
            detected_emotion = emotion
            break

    return detected_emotion, emojis.get(detected_emotion, '😐')

# Route to serve the HTML page
@app.route('/')
def index():
    return render_template('index.html')

# Route to handle emotion detection
@app.route('/detect-emotion', methods=['POST'])
def detect():
    data = request.get_json()
    text = data['text']
    emotion, emoji = detect_emotion(text)
    return jsonify({'emotion': emotion, 'emoji': emoji})

if __name__ == '__main__':
    app.run(debug=True)
