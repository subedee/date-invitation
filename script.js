const scriptURL = "https://script.google.com/macros/s/AKfycbz7jCjY41L9GQQlPin9ganhIKTWJRj5iy_hN5pdd76YCU7tZ570mN8jF09IHhDiLNPfog/exec";

/* ELEMENTS */
const questionEl = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const buttons = document.getElementById("buttons");
const dateSection = document.getElementById("dateSection");
const successSection = document.getElementById("successSection");

const dateInput = document.getElementById("date");
const placeInput = document.getElementById("place");
const summary = document.getElementById("summary");
const loveLetter = document.getElementById("loveLetter");

let yesScale = 1;
let noScale = 1;

/* DATA */
let firstQuestions = [];
let noQuestions = [];
let yesMessages = [];

/* LOAD JSON */
fetch("questions.json")
.then(res => res.json())
.then(data => {
    firstQuestions = data.firstQuestion;
    noQuestions = data.noQuestions;
    yesMessages = data.yesMessages;

    questionEl.innerText = random(firstQuestions);
});

function random(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

/* YES */
yesBtn.onclick = () => {

    buttons.classList.add("hidden");

    questionEl.innerText = random(yesMessages);

    setTimeout(() => {
        dateSection.classList.remove("hidden");
    }, 1200);
};

/* NO */
noBtn.onclick = () => {

    questionEl.innerText = random(noQuestions);

    yesScale += 0.2;
    noScale -= 0.12;

    yesBtn.style.transform = `scale(${yesScale})`;

    if (noScale > 0.2) {
        noBtn.style.transform = `scale(${noScale})`;
    } else {
        noBtn.style.display = "none";
    }
};

/* SAVE */
document.getElementById("saveBtn").onclick = () => {

    const date = dateInput.value;
    const place = placeInput.value;

    if (!date || !place) {
        alert("Please fill everything ❤️");
        return;
    }

    fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify({ date, place })
    })
    .then(() => {

        dateSection.classList.add("hidden");
        successSection.classList.remove("hidden");

        summary.innerHTML = `
            📅 ${date}<br>
            📍 ${place}<br>
            ❤️ Carrot approves 🐱
        `;

        loveLetter.innerHTML = `
            I promise flowers, momos & happiness 🌸🥟
        `;

        launchConfetti();
    });
};

/* RESET */
document.getElementById("resetBtn").onclick = () => {
    location.reload();
};

/* CONFETTI */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function launchConfetti() {

    let pieces = [];

    for (let i = 0; i < 100; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: -20,
            r: Math.random() * 6 + 3,
            dx: Math.random() * 4 - 2,
            dy: Math.random() * 5 + 2,
            color: `hsl(${Math.random() * 360},100%,60%)`
        });
    }

    let frame = 0;

    function draw() {
        ctx.clearRect(0,0,canvas.width,canvas.height);

        pieces.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
            ctx.fill();

            p.x += p.dx;
            p.y += p.dy;
        });

        frame++;
        if (frame < 180) requestAnimationFrame(draw);
    }

    draw();
}