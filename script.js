// select board 
// set the height and width of individual block
// calculate the numbers of blocks per column and per rows 
//create block , and put in the board , create a blocks array which will
// store the block with there cordinates 
// create a snake array - storing blocks of snake 
// render function - displaying snake 


const board = document.querySelector('.board');
const start = document.querySelector(".btn-start") ;
const restart = document.querySelector(".btn-restart");

const modal = document.querySelector(".modal");
const startBlock = document.querySelector(".start-game");
const gameOverBlock = document.querySelector(".game-over");

const highScoreEl= document.querySelector("#high-score");
const scoreEl = document.querySelector("#score");
const timeEl = document.querySelector("#time");

let highScore = 0;
let score = 0 ;
let time = `00-00`;
const blockHeight = 30;
const blockWidth = 30;

// calculating the number of block dynamically per row and per column

const cols = Math.floor(board.clientWidth/blockWidth);
const rows = Math.floor(board.clientHeight/blockHeight);


// for(let i = 0 ; i<rows*cols ; i++){
//     const block = document.createElement('div');
//     block.classList.add('block');
//     board.append(block);
// }

const blocks = [];
let snake =[{x:0, y:0}]; // head should be first block 
let direction = 'right';
let goal = {x:0 , y:0};
goal.x = Math.floor(Math.random()*rows);
goal.y = Math.floor(Math.random()*cols);

for(let row=0;row<rows ; row++){
    for(let col = 0 ; col<cols; col++ ){
            const block = document.createElement('div');
    block.classList.add('block');
    board.append(block);
    blocks[`${row}-${col}`] = block;
    }
}

function render(){

    blocks[`${goal.x}-${goal.y}`].classList.add("goal");
 // find new position of head with the help of direction ;
    let head = null;
    
    if(direction === "right"){
        head = {x:snake[0].x, y:snake[0].y+1};
    }else if(direction==="left"){
         head = {x:snake[0].x, y:snake[0].y-1};
    }else if(direction==="up"){
         head = {x:snake[0].x-1, y:snake[0].y};
    }else if(direction==="down"){
        head = {x:snake[0].x+1, y:snake[0].y};
    }
    
    if(head.x <0 || head.y <0  ||head.x >= rows || head.y>=cols){
    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.add("finish");
    })
        clearInterval(intervalId);
        modal.style.display = "flex";
        startBlock.style.display = "none";
        gameOverBlock.style.display= "flex";
        return ;
    }

    // if snake hits goal
    if(head.x == goal.x && head.y==goal.y){
        blocks[`${goal.x}-${goal.y}`].classList.remove("goal");
        goal.x = Math.floor(Math.random()*rows);
        goal.y = Math.floor(Math.random()*cols);

        score+= 10 ;
        scoreEl.innerText = score ;
    }else{
    let tail = snake.pop();
    blocks[`${tail.x}-${tail.y}`].classList.remove("fill");
    }
    snake.unshift(head);
 

    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}



let interlvalId= null ;
let timerIntervalId = null ;
// start for first time 
start.addEventListener("click" , ()=>{
    modal.style.display = "none";

highScore=localStorage.getItem("highScore")||0;
highScoreEl.innerText= highScore;
    intervalId = setInterval(()=>{
    render();
}, 300);
timerIntervalId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number);
    
    if(sec == 59){
    min +=1;
    sec =  0;}
    else sec +=1 ;
    time =`${min}-${sec}`;
    timeEl.innerText= time ;
}, 1000);
})

restart.addEventListener("click" , restartGame);


// restart game on over
function restartGame(){

if(score>highScore){
    highScore = score;
    localStorage.setItem("highScore" , highScore.toString());
}
// first clear previous cache 

score= 0 ;
time = `00-00`;

scoreEl.innerText= score ;
timeEl.innerText=time ;
highScoreEl.innerText=highScore;

blocks[`${goal.x}-${goal.y}`].classList.remove("goal");
snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill" , "finish");
        // blocks[`${segment.x}-${segment.y}`].classList.remove("finish");
})

modal.style.display="none";
snake = [{x:0, y:0}];
direction = "right";
goal.x = Math.floor(Math.random()*rows);
goal.y = Math.floor(Math.random()*cols);


interlvalId = setInterval(()=>{render()}, 300);
}

addEventListener("keydown" , (event)=>{
// ArrowRight
// ArrowLeft
// ArrowUp
// ArrowDown

if(event.key == "ArrowRight")
    direction = "right";
else if(event.key=="ArrowLeft")
    direction = "left";
else if(event.key=="ArrowUp")
    direction = "up";
else if(event.key=="ArrowDown")
    direction="down";
});