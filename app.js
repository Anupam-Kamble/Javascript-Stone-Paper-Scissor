let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    let options = ["rock", "paper", "scissors"];  // Fix 'scissors' spelling
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = () => {
    console.log('Game was a draw.');
     msg.innerText = "Game was a draw. Play again!!";  // Correct 'innerText' spelling
}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;  // Correct 'innerText' spelling
        console.log('You win!!');
        msg.innerText = `You win!! Your ${userChoice} beats ${compChoice}`;  // Correct template string
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;  // Correct 'innerText' spelling
        console.log('You lose');
        msg.innerText = `You lost. ${compChoice} beats Your ${userChoice}`;  // Correct variable names
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log('user choice = ', userChoice);

    const compChoice = genCompChoice();
    console.log('computer choice = ', compChoice);

    if (userChoice === compChoice) {
        drawGame();  // Fix function name
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;  // Fix spelling of 'scissors'
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {  // Correct 'addEventListener' spelling
    console.log('Choice was clicked');
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
