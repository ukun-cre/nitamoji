
const quizData = [
    { correct: "おうえん", wrong: "おおえん", speech: "おうえん、どっちかな？" },
    { correct: "おとうさん", wrong: "おとおさん", speech: "おとうさん、どっちかな？" },
    { correct: "おねえさん", wrong: "おねいさん", speech: "おねえさん、どっちかな？" },
    { correct: "つづく", wrong: "つずく", speech: "つづく、どっちかな？" },
    { correct: "とけい", wrong: "とけえ", speech: "とけい、どっちかな？" }
];
let score = 0; let isSound = true; let current;
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'sticker-screen') loadStickers();
}
function startGame() { score = 0; showScreen('quiz-screen'); next(); }
function next() {
    current = quizData[Math.floor(Math.random() * quizData.length)];
    const choices = [current.correct, current.wrong].sort(() => Math.random() - 0.5);
    document.getElementById('question-text').innerText = "どっちかな？";
    const b1 = document.getElementById('choice1'); const b2 = document.getElementById('choice2');
    b1.innerText = choices[0]; b2.innerText = choices[1];
    b1.className = b2.className = 'btn choice-btn';
    b1.disabled = b2.disabled = false;
    speak();
}
function speak() {
    if(!isSound) return;
    const m = new SpeechSynthesisUtterance(current.speech);
    m.lang = 'ja-JP'; m.rate = 0.8; window.speechSynthesis.speak(m);
}
function speakCurrentQuestion() { speak(); }
function checkAnswer(n) {
    const btn = document.getElementById('choice' + n);
    const correct = btn.innerText === current.correct;
    document.getElementById('choice1').disabled = document.getElementById('choice2').disabled = true;
    if(correct) {
        btn.classList.add('correct-anim'); score++; save(); setTimeout(next, 1200);
    } else {
        showScreen('result-screen');
        document.getElementById('result-message').innerText = "おしい！";
        document.getElementById('result-score').innerText = "せいかい数: " + score;
    }
}
function save() {
    const hs = Math.max(score, localStorage.getItem('hs') || 0);
    localStorage.setItem('hs', hs);
    if(score % 3 === 0) localStorage.setItem('st', (parseInt(localStorage.getItem('st') || 0) + 1));
}
function loadStickers() {
    document.getElementById('high-score').innerText = localStorage.getItem('hs') || 0;
    const container = document.getElementById('sticker-collection');
    container.innerHTML = '';
    for(let i=0; i<(localStorage.getItem('st') || 0); i++) {
        const d = document.createElement('div'); d.className = 'sticker'; d.innerText = '🎈';
        container.appendChild(d);
    }
}
function toggleSound() { isSound = document.getElementById('sound-toggle').checked; }
