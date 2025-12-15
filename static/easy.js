const GAP=130;
const pipeSpeed=2.5;
const spawnRate=2000;


const jump=new Audio("/static/dragon-flapping-wings-364476.mp3"); 
const scoresound=new Audio("/static/coin-257878.mp3");
const gameover=new Audio("/static/game-over-417465.mp3");
jump.volume=0.5; // setting volume 0 mute 1 max value
scoresound.volume=0.5;
gameover.volume=0.3;


const high_score="flappy_easy_highscore"; // highscore to know which one
let highScore=localStorage.getItem(high_score) || 0;
document.getElementById("highScore").innerText=highScore;

//document.addEventListener("DOMContentLoaded" , ()=>{

const bird=document.getElementById("bird"); // from html to css to js
const gameArea=document.getElementById("gameArea");
//const difSelect=document.getElementById("difficulty");

let birdY = 200; // y axis vertical position
let velocity=0; //bird speed
let gravity=0.4; // falling speed
let isAlive=true;
let score=0;
let gameStarted=false; //to not start the game automatically

// let GAP=130;
// let pipeSpeed=2.5;
// let spawnRate=2000;

//     difSelect.addEventListener("change" , ()=>{
//     if (gameStarted) return;

//     const dif=difSelect.value;

//     if (dif === "easy"){
//         GAP=130;
//         pipeSpeed=2.5;
//         spawnRate=2000;    
//     }
//     else if (dif === "medium"){
//         GAP=100;
//         pipeSpeed=3.5;
//         spawnRate=1800;    
//     }
//     else if (dif === "hard"){
//         GAP=50;
//         pipeSpeed=4.5;
//         spawnRate=1000;    
//     }
//     console.log("difficulty",dif,GAP,pipeSpeed,spawnRate);
// });

// from 37 to 47 is used for keybinding
document.addEventListener("keydown" , (event) => { //keydown->sytx for key pressing
    if (!gameStarted && event.code === "Space"){
        gameStarted=true; //game will start after click space
        //difSelect.disabled=true;
        startGame();      // pipes will run and game physics will be activated
     }

    if (gameStarted && event.code === "Space"){
        velocity=-7; // for jump strength
        jump.currentTime=0; //when space is pressed sound start from 0
        jump.play();
    }
});

function startGame() {
    requestAnimationFrame(gameLoop);
   // setInterval(createPipe,spawnRate); // how many time game should loop
    startPipe();
}

function startPipe(){
    if (!isAlive) return;
    createPipe();
    setTimeout(startPipe,spawnRate);

}
 
function createPipe() {
    if (!isAlive || !gameStarted) return ;

    const topHeight=Math.random() * 200 + 50 ; // random topheight of pipe
    const bottomHeight=500-topHeight - GAP ; // bottom pipe height

    const pipeTop=document.createElement("div");//created div for pipe here instead of html -> implicit call
    const pipeBottom=document.createElement("div");

    pipeTop.classList.add("pipe"); 
    pipeBottom.classList.add("pipe");

    pipeTop.style.height = topHeight + "px";
    pipeTop.style.top="0"; // top start from 0
    pipeTop.style.left="500px";

    pipeBottom.style.height = bottomHeight + "px";
    pipeBottom.style.bottom="0"; // top start from 0
    pipeBottom.style.left="500px";
     
    // using inheritance taking pipe class into the main class gameArea
    gameArea.appendChild(pipeTop);
    gameArea.appendChild(pipeBottom);

    let pipeX= 500;
    const movePipes=setInterval(()=>{
        if (!isAlive){
            clearInterval(movePipes);
            pipeTop.remove();
            pipeBottom.remove();
            return;
        }
        pipeX -= pipeSpeed;
        pipeTop.style.left = pipeX + "px";
        pipeBottom.style.left= pipeX + "px";

        if (pipeX === 50){   //for score increase
            score++;
            document.getElementById("score").innerText=score;
            if (score > highScore){
                highScore=score;
                localStorage.setItem(high_score,highScore);
                document.getElementById("highScore").innerText(highScore);
            }
            scoresound.currentTime=0;
            scoresound.play();
        }

        // collision detection

        const birdRect=bird.getBoundingClientRect();
        const topRect=pipeTop.getBoundingClientRect();
        const bottomRect=pipeBottom.getBoundingClientRect();

        if (
            (birdRect.right>topRect.left && 
            birdRect.left<topRect.right &&
            birdRect.top < topRect.bottom
        ) || 
        (birdRect.right>bottomRect.left && 
        birdRect.left<bottomRect.right &&
        birdRect.bottom > bottomRect.top
        ))
        {
            endGame();
        }

        if (pipeX < -60){
            pipeTop.remove();
            pipeBottom.remove();
            clearInterval(movePipes);
        }

    },16); // frames per second

    
}

function gameLoop(){
    if (!isAlive) return;
   
    if (gameStarted){

    velocity += gravity; //bird speed(up and down)
    birdY += velocity; // bird movement 
    bird.style.top=birdY + "px"; // bird movement done

    }

    if (birdY <= 0 || birdY >= 465){
        endGame();
    }

    requestAnimationFrame(gameLoop); // to be done in one frame

}

function endGame(){
    isAlive=false;
    gameover.play();
    setTimeout(()=>{
    alert("Game over your score is  " +score);
    location.reload();
    },300);
}


