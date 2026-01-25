//Getting the text
submitBtn.addEventListener('click', () => {
  const textInput = document.getElementById('textInput').value;
  const words = textInput.trim().split(/\s+/); // more robust split
  displayWord(words, 0);
});

function displayWord(words, i) {
  if (i >= words.length) {
        document.getElementById('pre').innerText = '';
        document.getElementById('orp').innerText = '';
        document.getElementById('post').innerText = '';
        return;
    }

  const word = words[i];
  const orpNum = getORP(word);

  document.getElementById('pre').innerText = word.slice(0, orpNum);
  document.getElementById('orp').innerText = word[orpNum] || '';
  document.getElementById('post').innerText = word.slice(orpNum + 1);

  const delay = computeDelay(word);
  setTimeout(() => displayWord(words, i + 1), delay);
}

// Tunable speed + multipliers
const WPM = 500; // adjust to taste
const MULTIPLIERS = {
  long: 1.2,
  comma: 2.0,
  sentence: 3.5,
  short: 0.9,
};

function computeDelay(word) {
  const base = 60000 / WPM;
  let f = 1;

  if (word.length <= 3) f *= MULTIPLIERS.short;
  if (word.length >= 8) f *= MULTIPLIERS.long;
  if (/[,;:]/.test(word)) f *= MULTIPLIERS.comma;
  if (/[.!?]["')]*$/.test(word)) f *= MULTIPLIERS.sentence; // end of sentence

  return base * f;
}

function getORP(word){
    var length = word.length
    if (length === 1) return 0;   
    if (length >= 2 && length <= 5) return 1;  
    if (length >= 6 && length <= 9) return 2; 
    if (length >= 10 && length <= 13) return 3; 
    return 4; 
}

const textInput = document.getElementById('textInput');
    textInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

