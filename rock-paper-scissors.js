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

    for (let index = 0; index < 5; index++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();

        console.log(`You chose: ${humanChoice}`);
        console.log(`Computer chose: ${computerChoice}`);

        playRound(humanChoice, computerChoice);
    }

    console.log("Final Score:");
    console.log(`Human: ${humanScore}, Computer: ${computerScore}`);
}

playGame();