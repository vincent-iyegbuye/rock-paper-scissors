function getComputerChoice() {
    let prob = getRandomIntInclusive(1, 3);
    let choice = "";

    console.log(prob);

    if (prob == 1) {
        choice = "rock";
    } else if (prob == 2) {
        choice = "paper";
    } else {
        choice = "scissors";
    }

    return choice;
}

function getRandomIntInclusive(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

function getHumanChoice() {
    let input = prompt("Your turn. What choice are you taking");
    return input.toLowerCase();
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let roundsPlayed = 0;


    const div = document.createElement('div');
    div.classList.add('game');
    document.body.append(div);

    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("buttons");
    div.appendChild(buttonContainer);

    const playRock = document.createElement("button");
    const playPaper = document.createElement("button");
    const playScissors = document.createElement("button");

    playRock.id = "rock";
    playPaper.id = "paper";
    playScissors.id = "scissors";

    playRock.textContent = "rock";
    playPaper.textContent = "paper";
    playScissors.textContent = "scissors";

    buttonContainer.appendChild(playRock);
    buttonContainer.appendChild(playPaper);
    buttonContainer.appendChild(playScissors);

    const resultsDiv =  document.createElement('div');
    resultsDiv.classList.add('results');
    div.appendChild(resultsDiv);

    const roundResult = document.createElement("p");
    const scoreDisplay = document.createElement("p");
    const finalResult = document.createElement("p");


    roundResult.textContent = "Choose rock, paper, or scissors.";
    scoreDisplay.textContent = "Score -> Human: 0, Computer: 0";
    finalResult.textContent = "";

    resultsDiv.appendChild(roundResult);
    resultsDiv.appendChild(scoreDisplay);
    resultsDiv.appendChild(finalResult);

    function playRound(humanChoice, computerChoice) {
        if (humanChoice == computerChoice) {
            roundResult.textContent = "It is a draw";
            return;
        }

        if (humanChoice == "rock") {
            if (computerChoice == "paper") {
                computerScore++;
                roundResult.textContent = "You lose. Paper beats Rock";
            } else if (computerChoice == "scissors") {
                humanScore++;
                roundResult.textContent ="You win! Rock beats Scissors";
            }
        } else if (humanChoice == "paper") {
            if (computerChoice == "rock") {
                humanScore++;
                roundResult.textContent = "You win! Paper beats Rock";
            } else if (computerChoice == "scissors") {
                computerScore++;
                roundResult.textContent = "You lose! Scissors beats Paper";
            }
        } else if (humanChoice == "scissors") {
            if (computerChoice == "rock") {
                computerScore++;
                roundResult.textContent = "You lose! Rock beats Scissors";
            } else if (computerChoice == "paper") {
                humanScore++;
                roundResult.textContent = "You win! Scissors beats Paper";
            }
        } else {
            console.log("Invalid choice");
        }
        roundsPlayed++;
        scoreDisplay.textContent = `Score -> Human: ${humanScore}, Computer: ${computerScore}`;

        if (roundsPlayed === 5) {
            if (humanScore > computerScore) {
                finalResult.textContent = "Final Result: You won the game!";
            } else if (computerScore > humanScore) {
                finalResult.textContent = "Final Result: Computer won the game!";
            } else {
                finalResult.textContent = "Final Result: The game is a draw!";
            }

            buttons.forEach(btn => btn.disabled = true);
        }

    }



    const buttons = document.querySelectorAll('button');

    buttons.forEach((btn) => {
        btn.textContent = btn.id;
        btn.addEventListener("click",() =>{
            let humanChoice = btn.id;
            let computerChoice = getComputerChoice();
            playRound(humanChoice,computerChoice);

        });
    });




}

playGame();