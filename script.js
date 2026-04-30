const quizData = [
  {
    question: "Atap segitiga dengan alas 8 m dan tinggi 3 m. Luasnya?",
    a: "12 m²",
    b: "10 m²",
    c: "20 m²",
    d: "16 m²",
    correct: "a"
  },
  {
    question: "Trapesium sisi 6 m & 10 m, tinggi 4 m. Luas?",
    a: "30 m²",
    b: "32 m²",
    c: "36 m²",
    d: "28 m²",
    correct: "b"
  },
  {
    question: "Jajar genjang alas 5 m, tinggi 2 m. Luas?",
    a: "9 m²",
    b: "12 m²",
    c: "10 m²",
    d: "8 m²",
    correct: "c"
  },
  {
    question: "Persegi panjang 12 × 8. Luas?",
    a: "88 m²",
    b: "96 m²",
    c: "100 m²",
    d: "80 m²",
    correct: "b"
  },
  {
    question: "Gabungan (10×6) + segitiga (10×4). Luas?",
    a: "75 m²",
    b: "85 m²",
    c: "80 m²",
    d: "70 m²",
    correct: "c"
  },
  {
    question: "Belah ketupat d1=12 cm, d2=16 cm. Luas?",
    a: "96 cm²",
    b: "80 cm²",
    c: "100 cm²",
    d: "90 cm²",
    correct: "a"
  },
  {
    question: "Persegi sisi 2 m. Luas?",
    a: "3 m²",
    b: "6 m²",
    c: "2 m²",
    d: "4 m²",
    correct: "d"
  },
  {
    question: "Persegi panjang 9 × 3. Keliling?",
    a: "24 m",
    b: "22 m",
    c: "20 m",
    d: "26 m",
    correct: "a"
  },
  {
    question: "Segitiga alas 6 m, tinggi 4 m. Luas?",
    a: "14 m²",
    b: "10 m²",
    c: "12 m²",
    d: "16 m²",
    correct: "c"
  },
  {
    question: "Trapesium 5 & 9, tinggi 3. Luas?",
    a: "21 m²",
    b: "24 m²",
    c: "18 m²",
    d: "20 m²",
    correct: "a"
  }
];

const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");

let current = 0;
let selected = null;
let score = 0;

function loadQuiz() {
  const data = quizData[current];

  questionEl.innerText = data.question;

  options[0].innerText = "A. " + data.a;
  options[1].innerText = "B. " + data.b;
  options[2].innerText = "C. " + data.c;
  options[3].innerText = "D. " + data.d;

  progress.style.width = ((current + 1) / quizData.length) * 100 + "%";
  progressText.innerText = `Soal ${current + 1}/${quizData.length}`;

  options.forEach(opt => opt.classList.remove("selected", "correct", "wrong"));
  selected = null;
}

options.forEach(opt => {
  opt.addEventListener("click", () => {
    options.forEach(o => o.classList.remove("selected"));
    opt.classList.add("selected");
    selected = opt.dataset.id;
  });
});

nextBtn.addEventListener("click", () => {
  if (!selected) {
    alert("Pilih jawaban dulu!");
    return;
  }

  const correct = quizData[current].correct;

  options.forEach(opt => {
    if (opt.dataset.id === correct) opt.classList.add("correct");
    if (opt.dataset.id === selected && selected !== correct) opt.classList.add("wrong");
  });

  if (selected === correct) score++;

  setTimeout(() => {
    current++;
    if (current < quizData.length) {
      loadQuiz();
    } else {
      document.querySelector(".quiz-container").innerHTML =
        `<h2>🎉 Skor kamu: ${score} / ${quizData.length}</h2>
         <button onclick="location.reload()">Main Lagi</button>`;
    }
  }, 800);
});

loadQuiz();