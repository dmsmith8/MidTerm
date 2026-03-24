let choice1 = document.getElementById("choice1");
let choice2 = document.getElementById("choice2");
let roundInput = document.getElementById("roundInput");
let head = document.getElementById("head");
let sceneCounter = 0; //Scene counter will = -1, will be title screen
let guessRound;
let winRound = 0;
let ad1;
let jd1;
let ak1;
let jk1;
let f1W;
let ad2;
let jd2;
let ak2;
let jk2;
let f2W;

// Checks if user input is valid
function validGuess() {
    try {
        guessRound = Math.round(roundInput.value);
        let integer = Number.isInteger(guessRound);
        if (!integer) throw "Input an integer";
        if (guessRound == "") throw "Guess the round when the KO will happen";
        if (guessRound > 3) throw "There are 3 rounds";
        if (guessRound < 1) throw "There are 3 rounds";
    } catch(err) {
        alert(err);
        sceneCounter--;
        roundInput.value = "";
    }
}

// Functions for buttons
function aDecision1() {
    sceneCounter = 2;
    console.log(sceneCounter);
    ad1 = true;
    console.log("ad1 is " + ad1);
    updateScene();
}
function jDecision1() {
    sceneCounter = 4;
    console.log(sceneCounter);
    jd1 = true;
    console.log("jd1 is " + jd1);
    updateScene();
}
function aKnockout1() {
    sceneCounter++;
    console.log(sceneCounter);
    ak1 = true;
    console.log("ak1 is " + ak1);
    updateScene();
}
function jKnockout1() {
    sceneCounter++;
    console.log(sceneCounter);
    jk1 = true;
    console.log("jk1 is " + jk1);
    updateScene();
}
function aDecision2() {
    sceneCounter = sceneCounter + 2;
    console.log(sceneCounter);
    ad2 = true;
    console.log("ad2 is " + ad2);
    updateScene();
}
function jDecision2() {
    sceneCounter = sceneCounter + 2;
    console.log(sceneCounter);
    jd2 = true;
    console.log("jd2 is " + jd2);
    updateScene();
}
function aKnockout2() {
    sceneCounter++;
    console.log(sceneCounter);
    ak2 = true;
    console.log("ak2 is " + ak2);
    updateScene();
}
function jKnockout2() {
    sceneCounter++;
    console.log(sceneCounter);
    jk2 = true;
    console.log("jk2 is " + jk2);
    updateScene();
}
function submit() {
    guessRound = roundInput.value;
    validGuess();
    console.log(guessRound);
    sceneCounter++;
    console.log(sceneCounter);
    updateScene();
    roundInput.value = "";
}
function goBack() {
    sceneCounter--;
    console.log(sceneCounter);
    updateScene();
}
function highScore() {
    winRound++;
    console.log("Score is " + winRound);
    sceneCounter++;
    console.log(sceneCounter);
    updateScene();
}
function lowScore() {
    winRound--;
    console.log("Score is " + winRound);
    sceneCounter;
    console.log(sceneCounter);
    updateScene();
}
function playerWin() {
    sceneCounter = sceneCounter + 2;
    console.log(sceneCounter);
    updateScene();
}
function playerLose() {
    sceneCounter++;
    console.log(sceneCounter);
    updateScene();
}

// Checks for a KO in fight 1
function isWKO1() {
    if (winRound > 0) {
        console.log(Math.random());
        if (Math.random() > 0.4) {
            sceneCounter = 7;
            f1W = true;
            console.log("KO");
            updateScene();
        } else if (Math.random() <= 0.4) {
            sceneCounter++;
            updateScene();
        }
    } else if (winRound === 0) {
        console.log(Math.random());
        if (Math.random() > 0.7) {
            sceneCounter = 7;
            f1W = true;
            console.log("KO");
            updateScene();
        } else if (Math.random <= 0.7) {
            sceneCounter++;
            updateScene();
        }
    } else if (winRound < 0) {
        console.log(Math.random());
        if (Math.random() > 0.8 ) {
            sceneCounter = 7;
            f1W = true;
            console.log("KO");
            updateScene();
        } else if (Math.random() <= 0.8) {
            sceneCounter++;
            updateScene();
        }
    }
}
function isLKO1() {
    if (winRound < 0) {
        if (Math.random() > 0.4) {
            sceneCounter = 8;
            f1W = false;
            console.log("KO");
            updateScene();
        } else if (Math.random() <= 0.4) {
            sceneCounter++;
            updateScene();
        }
    } else if (winRound === 0) {
        if (Math.random() > 0.6) {
            sceneCounter = 8;
            f1W = false;
            console.log("KO");
            updateScene();
        } else if (Math.random <= 0.6) {
            sceneCounter++;
            updateScene();
        }
    } else if (winRound > 0) {
        if (Math.random() > 0.8 ) {
            sceneCounter = 8;
            f1W = false;
            console.log("KO");
            updateScene();
        } else if (Math.random() <= 0.8) {
            sceneCounter++;
            updateScene();
        }
    }
}

// Clears all event listeners
function clearEventListen() {
    choice1.removeEventListener("click", submit);
    choice1.removeEventListener("click", aDecision1);
    choice1.removeEventListener("click", aKnockout1);
    choice1.removeEventListener("click", jDecision1);
    choice1.removeEventListener("click", jKnockout1);
    choice1.removeEventListener("click", aDecision2);
    choice1.removeEventListener("click", aKnockout2);
    choice1.removeEventListener("click", jDecision2);
    choice1.removeEventListener("click", jKnockout2);
    choice1.removeEventListener("click", goBack);
    choice1.removeEventListener("click", highScore);
    choice1.removeEventListener("click", lowScore);
    choice1.removeEventListener("click", isWKO1);
    choice1.removeEventListener("click", playerWin);
    choice1.removeEventListener("click", playerLose);
    choice1.removeEventListener("click", isLKO1);

    choice2.removeEventListener("click", submit);
    choice2.removeEventListener("click", aDecision1);
    choice2.removeEventListener("click", aKnockout1);
    choice2.removeEventListener("click", jDecision1);
    choice2.removeEventListener("click", jKnockout1);
    choice2.removeEventListener("click", aDecision2);
    choice2.removeEventListener("click", aKnockout2);
    choice2.removeEventListener("click", jDecision2);
    choice2.removeEventListener("click", jKnockout2);
    choice2.removeEventListener("click", goBack);
    choice2.removeEventListener("click", highScore);
    choice2.removeEventListener("click", lowScore);
    choice2.removeEventListener("click", isWKO1);
    choice2.removeEventListener("click", playerWin);
    choice2.removeEventListener("click", playerLose);
    choice2.removeEventListener("click", isLKO1);
}

// Story scenes
updateScene();
function updateScene() {
    if (sceneCounter === 0) {
        clearEventListen();
        head.innerHTML = "Meeting with Australians";
        choice1.value = "Decision";
            choice1.addEventListener("click", aDecision1);
        choice2.value = "Knockout";
            choice2.addEventListener("click", aKnockout1);
        roundInput.style.visibility = "hidden";

    } else if (sceneCounter === 1) {
        clearEventListen();
        choice1.value = "Submit";
        choice1.addEventListener("click", submit);
        choice2.value = "Go Back";
        choice2.addEventListener("click", goBack);
        roundInput.style.visibility = "visible";

    } else if (sceneCounter === 2) {
        clearEventListen();
        head.innerHTML = "Meeting with Jamaicans";
        choice1.value = "Decision";
            choice1.addEventListener("click", jDecision1);
        choice2.value = "Knockout";
        choice2.addEventListener("click", jKnockout1);
        roundInput.style.visibility = "hidden";

    } else if (sceneCounter === 3) {
        clearEventListen();
        choice1.value = "Submit";
            choice1.addEventListener("click", submit);
        choice2.value = "Go Back";
            choice2.addEventListener("click", goBack);
        roundInput.style.visibility = "visible";

        // Fight 1.1
    } else if (sceneCounter === 4) {
        clearEventListen();
        head.innerHTML = "Fight 1";
        choice1.value = "Lower Score";
            choice1.addEventListener("click", lowScore);
        choice2.value = "Higher Score";
            choice2.addEventListener("click", highScore);
            if (ak1 === true) {
                choice2.addEventListener("click", isWKO1());
            }
        roundInput.style.visibility = "hidden";
        // Fight 1.2
    } else if (sceneCounter === 5) {
        clearEventListen();
        choice1.value = "Higer Score";
            choice1.addEventListener("click", highScore);
            if (ak1 === true) {
                choice1.addEventListener("click", isWKO1());
            }
        choice2.value = "Lower Score";
            choice2.addEventListener("click", lowScore);
        // Fight 1.3
    } else if (sceneCounter === 6) {
        clearEventListen();
        choice1.value = "Higher Score";
            choice1.addEventListener("click", highScore);
            if (ak1 === true) {
                choice1.addEventListener("click", isWKO1());
            }
        choice2.value = "Lower Score";
            choice2.addEventListener("click", lowScore);
        // Fight 1 Win
    } else if (sceneCounter === 7) {
        clearEventListen();
        choice1.value = "Continue";
            choice1.addEventListener("click", playerWin);
        choice2.style.visibility = "hidden";
        if (f1W === true) {
            head.innerHTML = "Congratulations, you won by knockout!";
        } else if (winRound > 0) {
            head.innerHTML = "Congratulations, you won by decision!";
        } else if (winRound === 0) {
            head.innerHTML = "The fight was a draw";
        }
        // Fight 1 Lose
    } else if (sceneCounter === 8) {
        clearEventListen();
        choice1.value = "Countinue";
            choice1.addEventListener("click", playerLose);
        choice2.style.visibility = "hidden";
        if (f1W === false) {
            head.innerHTML = "You lost by knockout";
        } else if (winRound < 0) {
            head.innerHTML = "You lost by decision";
        } else if (winRound === 0) {
            head.innerHTML = "The fight was a draw";
        } else {
            sceneCounter = 9;
        }

        // Meeting 2
    } else if (sceneCounter === 9) {
        clearEventListen();
        head.innerHTML = "Meeting with Australians";
        choice1.value = "Decision";
            choice1.addEventListener("click", aDecision2);
        choice2.value = "Knockout";
            choice2.addEventListener("click", aKnockout2);
            choice2.style.visibility = "visible";
        roundInput.style.visibility = "hidden";
        } else if (sceneCounter === 10) {
        clearEventListen();
        choice1.value = "Submit";
        choice1.addEventListener("click", submit);
        choice2.value = "Go Back";
        choice2.addEventListener("click", goBack);
        roundInput.style.visibility = "visible";

    } else if (sceneCounter === 11) {
        clearEventListen();
        head.innerHTML = "Meeting with Jamaicans";
        choice1.value = "Decision";
            choice1.addEventListener("click", jDecision2);
        choice2.value = "Knockout";
        choice2.addEventListener("click", jKnockout2);
        roundInput.style.visibility = "hidden";

    } else if (sceneCounter === 12) {
        clearEventListen();
        choice1.value = "Submit";
            choice1.addEventListener("click", submit);
        choice2.value = "Go Back";
            choice2.addEventListener("click", goBack);
        roundInput.style.visibility = "visible";
    } else {
        head.innerHTML = "Fix it broke";
    }
}