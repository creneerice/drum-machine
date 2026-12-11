const display = document.getElementById("display");
const pads = document.querySelectorAll(".drum-pad");

function playDrum(key) {
  const audio = document.getElementById(key);

  if (!audio) return;

  audio.currentTime = 0;
  audio.play();

  display.innerText = audio.parentElement.id;
}

pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    playDrum(pad.textContent.trim());
  });
});

document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();

  if (["Q", "W", "E", "A", "S", "D", "Z", "X", "C"].includes(key)) {
    playDrum(key);
  }
});
