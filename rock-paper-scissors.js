
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let rand = Math.random();
    let prob = getRandomIntInclusive(1, 3);

    let choice = "";

    console.log(prob)
    
    if (prob == 1) {
        choice = "rock";
    }else if(prob == 2) {
        choice = "paper";       
    }
    else{
        choice = "scissors";
    }

    return choice;
}

function getRandomIntInclusive(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
}


function getHumanChoice(){
    let input = prompt("Your turn. What choice are you taking");
    return input.toLowerCase;
}

function playRound(humanChoice, computerChoice){

    // DRAW
    if (humanChoice == computerChoice){
        console.log("hah It is a draw")

    }
    if (humanChoice == "rock"){
        if (computerChoice == "paper"){
            computerScore = computerScore + 1;
            console.log("You lose. Paper beats Rock")
        }
        // Rock beats Scissors
        else if(computerChoice == "scissors"){
            humanScore = humanScore + 1;
            console.log("You win! Rock beats Scissors")
        }
    }    
    else if (humanChoice == "paper"){
        if (computerChoice == "rock"){
            humanScore = humanScore + 1;
            console.log("You win!. Paper beats Rock")
        }
        else if(computerChoice == "scissors"){
            computerScore = computerScore + 1;
            console.log("You lose!. Paper beats Scissors")
        }
    }else {
        if (computerChoice == "rock"){
            computerScore = computerScore + 1;
            console.log("You lose!. Rock beats Scissors")
        }
        else if(computerChoice == "paper"){
            humanScore = humanScore + 1;
            console.log("You win!. Scissors beats Paper")
        }

    }
}
