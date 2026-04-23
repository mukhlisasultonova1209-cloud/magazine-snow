let canvas = document.querySelector("#snow");
let ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snowflakes = [];

for (let i = 0; i < 500; i++) {
  snowflakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 4 + 1,
    d: Math.random() + 1
  });
};

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();
  
  for (let i = 0; i < snowflakes.length; i++) {
    let f = snowflakes[i];
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
  }
  
  ctx.fill();
  moveSnow();
};

let angle = 0;

function moveSnow() {
  angle += 0.01;
  for (let i = 0; i < snowflakes.length; i++) {
    let f = snowflakes[i];
    f.y += Math.pow(f.d, 2) + 1;
    f.x += Math.sin(angle) * 0.5;
    
    if (f.y > canvas.height) {
      snowflakes[i] = {
        x: Math.random() * canvas.width,
        y: 0,
        r: f.r,
        d: f.d
      }
    }
  }
};
setInterval(drawSnow, 25);

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});






let hearts = document.querySelectorAll(".heart i");

hearts.forEach(function(heart){
  heart.addEventListener("click", function () {
  heart.classList.toggle("fa-solid");
  heart.classList.toggle("fa-regular");
});
})





let regular = document.querySelector(".r_heart i");

regular.addEventListener("click", function () {
  regular.classList.toggle("fa-solid");
  regular.classList.toggle("fa-regular");
});

