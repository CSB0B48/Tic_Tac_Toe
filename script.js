const boxes = document.querySelectorAll(".box");
const main = document.querySelector("#main");
let el = null;
let filledBox = 0;

let board = [];

for (let i = 0; i < 3; i++) {
    board[i] = []; 
    for (let j = 0; j < 3; j++) {
        board[i][j] = ""; 
    }
}

let upcoming = "O";
let i = -1;
let j = -1;

boxes.forEach(box => {
    box.addEventListener("click", function() {
        let number = box.getAttribute("id");

        number = Number(number);
        i = Math.floor(number / 3);
        j = number % 3;

        if(board[i][j] === ""){
            board[i][j] = upcoming;

            this.innerText = upcoming;
            if(upcoming === "O"){
                this.style.color = "red";
                upcoming = "X";
            }
            else{
                upcoming = "O";
                this.style.color = "black";
            }
            filledBox++;
        }
        else{
            alert("invalid box");
        }
    });

    box.addEventListener("click", function() {
        let current = "O";
        if(upcoming === "X") current = "O";
        else current = "X";

        let win = false;
        let count = 0;
        for(let u = 0; u < 3; u++){
            if(board[u][j] === current) count++;
        }
        if(count === 3) win = true;
        count = 0;

        for(let v = 0; v < 3; v++){
            if(board[i][v] === current) count++;
        }
        if(count === 3) win = true;
        count = 0;

        if(i === j){
            for(let x = 0; x < 3; x++){
                if(board[x][x] === current) count++;
            }
            if(count === 3) win = true;
            count = 0;
        }

        if(i + j === 2){
            for(let z = 0, y = 2; z < 3 && y >= 0; z++, y--){
                    if(board[y][z] === current) count++;
            }
            if(count === 3) win = true;
            count = 0;
        }

        if(win === true || filledBox === 9){
            el = document.createElement("h1");
            if(filledBox === 9) el.innerText = "     Draw game!!";
            else el.innerText = "     " + current + " won this game!";
            el.style.color = "green";
            el.style.textAlign = "center";
            main.after(el);

            boxes.forEach(box => {
                box.innerText = "";});
            
            board = [
                ["", "", ""],
                ["", "", ""],
                ["", "", ""]
            ];

            upcoming = "O";   
            filledBox = 0;
        }
        else el.remove();

    });

});