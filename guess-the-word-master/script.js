const word = document.getElementById("word-display");
const dotContainer = document.querySelector(".dot-container");
const mistakesContainer = document.querySelector(".mistakes");
const tries = document.querySelectorAll(".tries");
const triesLabel = document.querySelector(".tries-container p");
const mistakes = document.querySelectorAll(".letter");
const letterInputs = document.querySelectorAll(".letter-input");
const randomBtn = document.querySelector(".random-btn");
const resetBtn = document.querySelector(".reset-btn");
const form = document.querySelector("form");

const words = ['flower', 'fellow', 'coding', 'garden', 'planet', 'silver', 'golden'];
let currentWord = "";
let triesCount = 0;
const mistakeLetters = new Set();

randomBtn.addEventListener('click', startNewGame);
resetBtn.addEventListener('click', resetGame);

form.addEventListener('submit', (event)=> {
    event.preventDefault();

    const guess = Array.from(letterInputs).map(input=> input.value).join("");

    if(guess === currentWord){
        alert("Congratulations! You guessed it right.");
        letterInputs.forEach((input)=>{
            input.disabled = true;
        });
        return;
    }

    if(guess.length !== 6){
        return;
    }

    if(guess !== currentWord){
        triesCount++;
        triesLabel.textContent = `Tries(${triesCount}/5):`;
    
        tries[triesCount - 1].style.background = "linear-gradient(135deg, #7429C6, #c7368e)";

        guess.split("").forEach((letter)=>{
            if(!currentWord.includes(letter) && !mistakeLetters.has(letter)){
                mistakeLetters.add(letter);

                const mistake = document.createElement("span");
                mistake.className = "letter";
                mistake.textContent = letter;
                mistakesContainer.appendChild(mistake);
            }
        });

        if(triesCount >= 5){
            alert(`Game over! The word was ${currentWord}.`);
            letterInputs.forEach((input)=>{
                input.disabled = true;
            });
            return;
        }

        letterInputs.forEach((input)=>{
            if(!input.classList.contains("correct-letter")){
                input.value = "";
            }
        });

        letterInputs[0].focus();
    }
});

function startNewGame(){
    const randomIndex = Math.floor(Math.random() * words.length);
    currentWord = words[randomIndex];

    const scramblledletters = currentWord.split("");
    for(let i = scramblledletters.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [scramblledletters[i], scramblledletters[j]] = [scramblledletters[j], scramblledletters[i]];
    }

    word.textContent = scramblledletters.join("");

    letterInputs.forEach(input=>
        input.value = ""
    );

    mistakesContainer.innerHTML = "";
    triesCount = 0;
    resetGame();
}

function resetGame(){
    mistakesContainer.innerHTML = "";
    mistakeLetters.clear();
    triesCount = 0;
    triesLabel.textContent = `Tries(${triesCount}/5):`;
    letterInputs.forEach((input)=>{
        input.classList.remove("correct-letter");
        input.value = "";
        input.disabled = false;
    });
    tries.forEach(dot=>{
        dot.style.background = "#4A5567";
    });
}

startNewGame();

document.addEventListener('keydown', (event)=>{
    if(event.key === "Enter"){
        event.preventDefault();
        form.requestSubmit();
    }
});

letterInputs.forEach((input, index)=> {
    input.addEventListener('input', ()=>{
        const letter = input.value.toLowerCase();

        if(letter === currentWord[index]){
            input.classList.add("correct-letter");
            input.disabled = true;

            const nextInput = letterInputs[index+1];
            if(nextInput){
                nextInput.focus();
            }
        }
    });
});