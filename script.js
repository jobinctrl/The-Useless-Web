const subjects = ["My cat", "The neighbor", "A raccoon", "An alien", "My imaginary friend"];
const verbs = ["stole", "ate", "hacked", "exploded", "sneezed on"];
const objects = ["my homework", "the router", "the universe", "my motivation", "my alarm clock"];
const reasons = ["because it was Tuesday", "due to quantum physics", "while sleepwalking", "on a dare", "because Mercury is in retrograde"];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateExcuse() {
  const excuse = `${getRandom(subjects)} ${getRandom(verbs)} ${getRandom(objects)} ${getRandom(reasons)}.`;
  document.getElementById("excuse").innerText = excuse;
}

function speakExcuse() {
  const text = document.getElementById("excuse").innerText;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.pitch = 1.5;
  utterance.rate = 1;
  speechSynthesis.speak(utterance);
}
