const title = document.querySelector("#title");
const message = document.querySelector("#message");
const count = document.querySelector("#count");
const action1 = document.querySelector("#action1");
const action2 = document.querySelector("#action2");
//your code starts here
let nextMovie = 0;

function renderDots(selectedPosition) {
  let dots = "";
  for (let i = 1; i <= 2; i++) {
    dots += i === selectedPosition ? "●" : "○";
  }
  count.textContent = dots;
}

function swapMovie() {
  if (nextMovie === 0) {
    title.textContent = "Moonrise";
    message.textContent = "Now showing";
    renderDots(1);
    nextMovie = 1;
  } else {
    title.textContent = "Starlight";
    message.textContent = "Late show!";
    renderDots(2);
    nextMovie = 0;
  }
}

function resetMovie() {
  nextMovie = 0;
  title.textContent = "Coming soon";
  message.textContent = "Pick a movie";
  renderDots(0);
}

renderDots(0);
action1.addEventListener("click", swapMovie);
action2.addEventListener("click", resetMovie);