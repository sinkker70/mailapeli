const dialog = document.getElementById("gameOverDialog");
const closeButton = document.getElementById("close");

const canvas = document.getElementById("canvaasi");
const ctx = canvas.getContext('2d');

let raf; 
let inputStates = {} //näppäinten painallukset
let score = 0;
let endGame = false;

const ball = {
    x: 100, 
    y: 100, 
    vx: 5, //nopeus ja suunta
    vy: 2, 
    radius: 25, 
    color: 'blue',

    draw() {
        ctx.beginPath(); 
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2, true);
        ctx.closePath(); 
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

const maila = {
    x: 250, 
    y: 385, 
    vx: 5, //nopeus ja suunta
    leveys: 100,
    korkeus: 15,
    color: 'red',
    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.leveys, this.korkeus)
    }
}; 

function törmääköPalloMailaan() {
    //törmääkö pallo mailaan
    let testX = ball.x;
    let testY = ball.y;

    if (testX < maila.x) testX = maila.x;
    else if (testX > (maila.x + maila.leveys)) testX = maila.x + maila.leveys;

    if (testY < maila.y) testY = maila.y;
    else if (testY > (maila.y + maila.korkeus)) testY = maila.y + maila.korkeus;

    let distX = ball.x - testX;
    let distY = ball.y - testY;

    let distance = Math.sqrt((distX * distX) + (distY * distY));

    if (distance <= ball.radius) {
        ball.vy *= -1;
        plusScore();
    }
}

function törmääköMailaSeinään() {
    //törmääkö maila seinään
    if(maila.x < 0) maila.x = 0;
    if(maila.x + maila.leveys > canvas.clientWidth) 
        maila.x = canvas.clientWidth - maila.leveys;
}

//peliluuppi
function draw() {
    if(endGame) return;

    ctx.clearRect(0,0,canvas.clientWidth,canvas.clientHeight);
    ball.draw()
    maila.draw()

    //liikuta pelimaailmaa, kaikki objektit

    ball.x += ball.vx;
    ball.y += ball.vy;

    if(inputStates.right) {
        maila.x += maila.vx;
    }
    if(inputStates.left) {
        maila.x -= maila.vx;
    }

    törmääköMailaSeinään();

    törmääköPalloMailaan();

    //törmääkö pallo seinään
    if(ball.y - ball.radius <0) {  //yläreuna, y=0 ylhäällä
        ball.vy *= -1;
    }
    if(ball.y + ball.radius > canvas.clientHeight) { //alareuna
        //ball.vy *= -1;
        gameOver();
    }
    if(ball.x + ball.radius > canvas.clientWidth || ball.x - ball.radius <0) {
        ball.vx *= -1;
    }

    raf = window.requestAnimationFrame(draw);
}


window.addEventListener('keydown', function(event) {
    console.log(event);
    if(event.key == "ArrowRight") {
        console.log("oikea nuoli painettu");
        inputStates.right = true;
    }
    if(event.key == "ArrowLeft") {
        console.log("vasen nuoli painettu")
        inputStates.left = true
    }
}, false)

window.addEventListener('keyup', function(event){
    console.log(event)
    if(event.key == "ArrowRight") {
        console.log("Oikea nuoli nostettu")
        inputStates.right = false
    }
    if(event.key == "ArrowLeft") {
        console.log("vasen nuoli nostettu")
        inputStates.left = false
    }
}, false)

function plusScore() {
    score += 1;
    document.getElementById("score").innerHTML = `Score: ${score}`;
}

function gameOver() {
    endGame = true;
    cancelAnimationFrame(raf);

    document.getElementById("finalScore").innerHTML = `Final Score: ${score}`;
    dialog.showModal();
}

draw();

function resetGameState() {
    ball.x = 100;
    ball.y = 100;
    ball.vx = 5;
    ball.vy = 2;

    maila.x = 250;
}

function restartGame() {
    document.getElementById("gameOverDialog").close();

    score = 0;
    document.getElementById("score").innerHTML = `Score: ${score}`;

    endGame = false;
    resetGameState();

    draw(); //käynnistä loop uudelleen
}

