let gameSeq = [];
let userSeq = [];

let btnColors = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (!started) {
    console.log("Game Started");
    started = true;
    levelUp();
  }
});

function flashBtn(btn) {
  btn.classList.add("flash");

  setTimeout(() => {
    btn.classList.remove("flash");
  }, 300);
}

function levelUp() {
  userSeq = [];
  level++;

  h2.innerText = `Level ${level}`;

  let randIdx = Math.floor(Math.random() * btnColors.length);
  let randColor = btnColors[randIdx];

  let randBtn = document.querySelector(`.${randColor}`);

  gameSeq.push(randColor);

  console.log("Game Seq:", gameSeq);

  flashBtn(randBtn);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h2.innerText = `Game Over! Press any key to restart`;
    resetGame();
  }
}
function btnPress() {
  let btn = this;
  flashBtn(btn);
  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);
  console.log("User Seq:", userSeq);
  checkAns(userSeq.length - 1);
}
function resetGame() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}
let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
  btn.addEventListener("click", btnPress);
}
