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

    function playRound(humanChoice, computerChoice) {
        if (humanChoice == computerChoice) {
            console.log("It is a draw");
            return;
        }

        if (humanChoice == "rock") {
            if (computerChoice == "paper") {
                computerScore++;
                console.log("You lose. Paper beats Rock");
            } else if (computerChoice == "scissors") {
                humanScore++;
                console.log("You win! Rock beats Scissors");
            }
        } else if (humanChoice == "paper") {
            if (computerChoice == "rock") {
                humanScore++;
                console.log("You win! Paper beats Rock");
            } else if (computerChoice == "scissors") {
                computerScore++;
                console.log("You lose! Scissors beats Paper");
            }
        } else if (humanChoice == "scissors") {
            if (computerChoice == "rock") {
                computerScore++;
                console.log("You lose! Rock beats Scissors");
            } else if (computerChoice == "paper") {
                humanScore++;
                console.log("You win! Scissors beats Paper");
            }
        } else {
            console.log("Invalid choice");
        }

        console.log(`Score -> Human: ${humanScore}, Computer: ${computerScore}`);
    }

    const playRock = document.createElement('button');
    const playPaper = document.createElement('button');
    const playScissors = document.createElement('button');

    playRock.setAttribute('id', 'rock');
    playPaper.setAttribute('id', 'paper');
    playScissors.setAttribute('id', 'scissors');




    const div = document.createElement('div');
    div.classList.add('results');
    document.body.append(div);
    div.appendChild(playRock);
    div.appendChild(playPaper);
    div.appendChild(playScissors);


    const buttons = document.querySelectorAll('button');

    buttons.forEach((btn) => {
        btn.textContent = btn.id;
        btn.addEventListener("click",() =>{
            let humanChoice = btn.id;
            let computerChoice = getComputerChoice();
            playRound(humanChoice,computerChoice);

        });
    });




    console.log("Final Score:");
    console.log(`Human: ${humanScore}, Computer: ${computerScore}`);
}

playGame();