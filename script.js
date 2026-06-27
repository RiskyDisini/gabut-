const game=document.getElementById("game");
const player=document.getElementById("player");
const scoreText=document.getElementById("score");

let playerX=180;
let score=0;
let speed=4;
let playing=true;

game.addEventListener("touchmove", (e) => {
    e.preventDefault();

    const rect = game.getBoundingClientRect();
    playerX = e.touches[0].clientX - rect.left - 20;

    if(playerX < 0) playerX = 0;
    if(playerX > 360) playerX = 360;

    player.style.left = playerX + "px";
}, { passive: false });
speed = Number(document.getElementById("level").value);
function createEnemy(){

if(!playing)return;

const enemy=document.createElement("div");
enemy.className="enemy";
enemy.style.left=Math.random()*360+"px";

game.appendChild(enemy);

let y=-40;

const move=setInterval(()=>{

if(!playing){
clearInterval(move);
return;
}

y+=speed;
enemy.style.top=y+"px";

const ex=enemy.offsetLeft;
const ey=enemy.offsetTop;

if(
ey>540 &&
ex<playerX+40 &&
ex+40>playerX
){
alert("GAME OVER, TRY AGAIN BOT\n\nScore : " + score);
playing=false;
}

if(y>620){
enemy.remove();
clearInterval(move);
}

},20);

}

setInterval(()=>{
if(playing){
score++;
scoreText.innerHTML=score;
speed=3+score/20;
}
},1000);

function enemySpawn(){
    if(!playing) return;

    createEnemy();

    let delay = 700;

    switch(document.getElementById("level").value){
        case "2":
            delay = 900;
            break;
        case "4":
            delay = 700;
            break;
        case "7":
            delay = 400;
            break;
    }

    setTimeout(enemySpawn, delay);
}

enemySpawn();

function restart(){
location.reload();
}