
const board = document.getElementById("board");
const info = document.getElementById("info");
const turnText = document.getElementById("turn");

let players = [1,1,1,1];
let current = 0;

const snakes = {17:7, 54:34, 62:19, 98:79};
const ladders = {3:38, 8:31, 28:84, 58:77};

function createBoard(){
    for(let i=100;i>=1;i--){
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.id = "cell-"+i;
        cell.innerText = i;
        if(snakes[i]){
            let s = document.createElement("div");
            s.className = "snake";
            cell.appendChild(s);
        }
        board.appendChild(cell);
    }
    updatePlayers();
}

function updatePlayers(){
    document.querySelectorAll(".player").forEach(p=>p.remove());
    players.forEach((pos,i)=>{
        const p = document.createElement("div");
        p.className = "player p"+(i+1);
        document.getElementById("cell-"+pos).appendChild(p);
    });
}

function rollDice(){
    const dice = Math.floor(Math.random()*6)+1;
    info.innerText = `🎲 Player ${current+1} rolled ${dice}`;
    players[current] += dice;
    if(players[current] > 100) players[current] = 100;

    if(snakes[players[current]]){
        info.innerText += " 🐍 Snake bite!";
        players[current] = snakes[players[current]];
    }
    if(ladders[players[current]]){
        info.innerText += " 🪜 Ladder climb!";
        players[current] = ladders[players[current]];
    }

    if(players[current] === 100){
        info.innerText = `🎉 Player ${current+1} Wins!`;
        return;
    }

    current = (current+1) % 4;
    turnText.innerText = `Player ${current+1} Turn`;
    updatePlayers();
}

createBoard();
