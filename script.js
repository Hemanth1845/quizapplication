const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false }
    ]
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true }
    ]
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false }
    ]
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false }
    ]
  }
];

let startscreen = document.getElementById("startscreen");
let startbtn = document.getElementById("startbtn");
let quizscreen = document.getElementById("quizscreen");
let ques = document.querySelector("h2");
let totalquestions = document.getElementById("total-questions");
let currentquestions = document.getElementById("current-question");
let scorespan = document.getElementById("score");
let answercontainer = document.getElementById("answer-container");
let progressbar = document.getElementById("progress");
let resultscreen = document.getElementById("resultscreen");
let restartbtn = document.getElementById("restartbtn");
let finalscore = document.getElementById("final-score");
let totalen = document.getElementById("total-len");
let result = document.getElementById("result");

let n = quizQuestions.length;
let index = 0;
let score = 0;
totalquestions.innerHTML = n;

function startQuiz(){
  index = 0;
  score = 0;
  startscreen.classList.remove("active");
  quizscreen.classList.add("active");
  resultscreen.classList.remove("active");
  showQuestion();
}


function showQuestion(){
  answercontainer.innerHTML = "";
  let data = quizQuestions[index];
  ques.innerHTML = data.question;
  scorespan.innerHTML = score;
  currentquestions.innerHTML = index + 1;

  let percentage = (index / n) * 100;
  progressbar.style.width = percentage + "%";

  data.answers.forEach((answer)=>{
    let btn = document.createElement("button");
    btn.textContent = answer.text;
    btn.classList.add("answer-btn");
    
    btn.addEventListener('click',()=>{
      if(answer.correct){
        score++;
        btn.classList.add("correct");
      }
      else{
        btn.classList.add("incorrect");
      }

      Array.from(answercontainer.children).forEach(btn=>{
        btn.disabled = true;
      });

      setTimeout(()=>{
        index++;
        if(index < n){
          showQuestion();
        }
        else{
          resultfunction();
        }

    },800);

  });

    answercontainer.appendChild(btn);
   
  });
  

  

}

function resultfunction(){
  quizscreen.classList.remove("active");
  resultscreen.classList.add("active");
  finalscore.innerHTML = score;
  totalen.innerHTML = n;
  if(score == n){
    result.innerHTML = "Excellent! You got all the answers correct!";
  }
  else if(score >= n/2){
    result.innerHTML = "Good job! You got more than half of the answers correct.";
  }
  else{
    result.innerHTML = "Better luck next time! You got less than half of the answers correct.";
  }
}

startbtn.addEventListener('click',startQuiz);
restartbtn.addEventListener('click',startQuiz);