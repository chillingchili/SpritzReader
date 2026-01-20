//Getting the text
const submitBtn = document.getElementById('submitBtn');
submitBtn.addEventListener('click', () => {
    const textInput = document.getElementById('textInput').value;
    console.log('User input:', textInput);
    const words = textInput.split(' ');

    //Showing one word with highlight
    let i = 0;
    const interval = setInterval(() => {
        if(i < words.length) {
        const word = words[i];
        const orpNum = getORP(word);

        const pre = word.slice(0, orpNum);
        const orp = word[orpNum];
        const post = word.slice(orpNum + 1);

        document.getElementById('pre').innerHTML = pre;
        document.getElementById('orp').innerHTML = `<strong style="color: red;">${orp}</strong>`;
        document.getElementById('post').innerHTML = post;
        i++;
        } else {
            clearInterval(interval);
        }
    }, 100);
});

function getORP(word){
    var length = word.length
    if (length === 1) return 0;   
    if (length >= 2 && length <= 5) return 1;  
    if (length >= 6 && length <= 9) return 2; 
    if (length >= 10 && length <= 13) return 3; 
    return 4; 
}

