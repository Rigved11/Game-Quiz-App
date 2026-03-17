const API = "http://localhost:5000/api/quiz/questions";

let questions = [];
let current = 0;
let score = 0;
let timer;
let time = 10;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const progressEl = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");


async function loadQuestions(){

let res = await fetch(API);

questions = await res.json();

shuffleQuestions();

showQuestion();

}


function shuffleQuestions(){

questions.sort(() => Math.random() - 0.5);

}


function showQuestion(){

clearInterval(timer);

time = 10;

timeEl.innerText = time;

timer = setInterval(updateTimer,1000);

let q = questions[current];

questionEl.innerText = q.question;

optionsEl.innerHTML = "";

let shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);

shuffledOptions.forEach(option => {

let btn = document.createElement("button");

btn.innerText = option;

btn.onclick = () => selectAnswer(btn, option, q.answer);

optionsEl.appendChild(btn);

});

updateProgress();

}


function updateTimer(){

time--;

timeEl.innerText = time;

if(time <= 0){

score--;

nextQuestion();

}

}


function selectAnswer(button, selected, correct){

clearInterval(timer);

if(selected === correct){

button.classList.add("correct");

score++;

}else{

button.classList.add("wrong");

score--;

}

scoreEl.innerText = score;

Array.from(optionsEl.children).forEach(btn => btn.disabled = true);

}


nextBtn.onclick = nextQuestion;


function nextQuestion(){

current++;

if(current < questions.length){

showQuestion();

}else{

finishQuiz();

}

}


function finishQuiz(){

questionEl.innerText = "Quiz Finished 🎉";

optionsEl.innerHTML = "";

nextBtn.style.display = "none";

timeEl.innerText = "0";

progressEl.style.width = "100%";

alert("Final Score: " + score);

}


function updateProgress(){

let percent = (current / questions.length) * 100;

progressEl.style.width = percent + "%";

}


loadQuestions();