let userScore = 0;
let compscore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score")
const compScorePara = document.querySelector("#comp-score");

const genComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];
   const randIdx = Math.floor(Math.random() * options.length);
   return options[randIdx];
}

const drawGame = () =>{
    msg.innerText = "DRAW!";
}

const showWinner = (userWin,userchoice,compChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        
        msg.innerText = `you win ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compscore++;
        compScorePara.innerText = compscore;
        
        msg.innerText =  `computer wins ${compChoice} beats ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userchoice)=>{
    console.log("user choice =" , userchoice);
    const compChoice = genComputerChoice();
    console.log("comp choice =", compChoice);

    if(userchoice===compChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userchoice === "rock"){
            userWin = compChoice === "paper" ? false: true;

        } else if( userchoice=== "paper"){
            userWin = compChoice === "scissors" ? false : true;
        } else{
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userchoice,compChoice);
    }
};
choices.forEach((choice)=> {
    
    choice.addEventListener("click", ()=>{
        const userchoice = choice.getAttribute("ID");
        playGame(userchoice);
    });
});