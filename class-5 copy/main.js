document.addEventListener('DOMContentLoaded',function() {


let h = 0;
let m = 0;
let s = 0;

function checkTime(value) {
  return value < 10 ? "0" + value : value;
}

function displayTime() {
  document.getElementById("time").innerHTML =
    checkTime(h) + ":" + checkTime(m) + ":" + checkTime(s);
}

function tick() {
  s++;

  if (s >= 60) {
    s = 0;
    m++;
  }

  if (m >= 60) {
    m = 0;
    h++;
  }

  if (h >= 24) {
    h = 0;
  }

  displayTime();
}

function randomTime() {
  h = Math.floor(Math.random() * 24);
  m = Math.floor(Math.random() * 60);
  s = Math.floor(Math.random() * 60);

  displayTime();
}

document.getElementById("snooze-button").addEventListener("click", function () {
  randomTime();
});

displayTime();
setInterval(tick, 1000);

})

    