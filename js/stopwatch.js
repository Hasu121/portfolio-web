let timer;
let seconds = 0;
const stopwatch = document.getElementById("stopwatch");

function startStopwatch(){
  if (!timer) {
    timer = setInterval(updateStopwatch, 1000); // Increment every 1 second
  }
}

function stopStopwatch(){
  clearInterval(timer);
  timer = null;
}

function resetStopwatch(){
  clearInterval(timer);
  timer = null;
  seconds = 0;
  stopwatch.textContent = seconds;
}

function updateStopwatch(){
  seconds += 1;
  stopwatch.textContent = seconds;
}