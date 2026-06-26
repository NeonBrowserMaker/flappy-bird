const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const bird = {
    x: 80,
    y: 250,
    width: 30,
    height: 30,
    velocity: 0
};

const gravity = 0.5;
const jump = -8;

let pipes = [];
let frame = 0;
let score = 0;
let gameOver = false;

document.addEventListener("keydown", e=>{
    if(e.code==="Space" && !gameOver){
        bird.velocity = jump;
    }
});

document.addEventListener("click", ()=>{
    if(!gameOver){
        bird.velocity = jump;
    }
});

function addPipe(){
    const gap = 150;
    const top = Math.random()*250+50;

    pipes.push({
        x:400,
        width:60,
        top:top,
        bottom:top+gap
    });
}

function update(){

    if(gameOver) return;

    frame++;

    bird.velocity += gravity;
    bird.y += bird.velocity;

    if(frame%100===0){
        addPipe();
    }

    pipes.forEach(pipe=>{
        pipe.x -= 2;

        if(
            bird.x+bird.width>pipe.x &&
            bird.x<pipe.x+pipe.width &&
            (bird.y<pipe.top ||
            bird.y+bird.height>pipe.bottom)
        ){
            gameOver=true;
        }

        if(pipe.x+pipe.width===bird.x){
            score++;
        }
    });

    pipes = pipes.filter(p=>p.x+p.width>0);

    if(bird.y<0 || bird.y+bird.height>600){
        gameOver=true;
    }
}

function draw(){

    ctx.clearRect(0,0,400,600);

    // Bird
    ctx.fillStyle="yellow";
    ctx.fillRect(
        bird.x,
        bird.y,
        bird.width,
        bird.height
    );

    // Pipes
    ctx.fillStyle="green";
    pipes.forEach(pipe=>{
        ctx.fillRect(pipe.x,0,pipe.width,pipe.top);
        ctx.fillRect(pipe.x,pipe.bottom,pipe.width,600-pipe.bottom);
    });

    ctx.fillStyle="black";
    ctx.font="30px Arial";
    ctx.fillText(score,180,50);

    if(gameOver){
        ctx.font="40px Arial";
        ctx.fillText("Game Over",90,300);
        ctx.font="20px Arial";
        ctx.fillText("Refresh to play again",95,340);
    }
}

function gameLoop(){
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();