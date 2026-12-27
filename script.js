
// have a score in the top right and show the time left in the top left (120 seconds)

let a;
let b;
let ans;


let score = 0;
let time = 120;

const title = document.getElementById('title');

const btn = document.getElementById('start');
const square = document.getElementById('box');
const squareText = document.getElementById('equation');

const text = document.getElementById('txt');
square.appendChild(text);
text.value = "";

const points = document.getElementById('score');
const t = document.getElementById('time');

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function solve(time) {
  const boom = setInterval(() => {
    text.value = ans; 
    text.dispatchEvent(new Event("input"));
  }, time);

  const controller = new AbortController();

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      clearInterval(boom);
      controller.abort();
    }
  }, { signal: controller.signal }
  );
}

function makeEquation() {

  let n = Math.ceil(Math.random() * 4);
  switch (n) {

    case 1: // add 
      a = random(2, 100);
      b = random(2, 100);

      squareText.textContent = `${a} + ${b} = `;
      ans = a + b;

      break;

    case 2: // sub 
      a = random(2, 100);
      b = random(2, 100);

      if (a < b) {
        let temp = a;
        a = b;
        b = temp;
      }

      squareText.textContent = `${a} - ${b} = `;
      ans = a - b;

      break;

    case 3: // mult 
      a = random(2, 12);
      b = random(2, 100);

      squareText.textContent = `${a} × ${b} = `;
      ans = a * b;

      break;

    case 4: // div
      c = random(2, 12);
      b = random(2, 100);
      a = c*b;

      squareText.textContent = `${a} ÷ ${b} = `;
      ans = a / b;

      break;



  }

}

makeEquation();


btn.addEventListener('click', () => {
  btn.style.display = 'none';
  square.style.display = 'flex';
  title.style.fontSize = '30px';
  text.focus();

  t.textContent = `Time: ${time}`;

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      solve(100);
    }
  });

  const timer = setInterval(() => {
    time--;
    t.textContent = `Time: ${time}`;


//    text.value = ans;
 //   text.dispatchEvent(new Event("input"));

    if (time <= 0) {
      clearInterval(timer); 

      document.getElementById("txt").style.visibility = "hidden";
      document.getElementById("equation").style.visibility = "hidden";
      document.getElementById("time").style.visibility = "hidden";

      document.getElementById("score").style.fontSize = '50px';
      document.getElementById("score").style.top = 'auto';
      document.getElementById("score").style.right = 'auto';

    }

  }, 1000);


});

text.addEventListener('input', (event) => {
  num = event.target.value;

  if (num == ans) {
    text.value = "";
    makeEquation();
    score++;
    points.textContent = `Score: ${score}`;
    

  }

});

  

