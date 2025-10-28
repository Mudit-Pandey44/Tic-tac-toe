let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelectorAll(".resrt-btn");
let newGamebtn=document.querySelectorAll("#new-btn");
let msgcontainer=document.querySelectorAll(".msg-container");
let msg=document.querySelectorAll("#msg");

let turn0=true; //playerX , player0

const winpatter=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
    turn0 = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click",() =>{
        console.log("box was cliked");
        if(turn0){
            //player0
            box.innerText="0";
            turn0=false;
        }else{
            //playerX
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;

        checkWinner();

    });
});
const disableBoxes= () => {
    for (let box of boxes){
        box.disabled=true;
    }
}

const enableBoxes= () => {
    for (let box of boxes){
        box.disabled=true;
        box.innerText="";
    }
}

const showWinner=(winner) =>{
    msg.innerText=`Congratulation , Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
};

const checkWinner= () => {
    for(let pattern of winpatter){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "" ){
            if (pos1Val === pos2Val  && pos2Val === pos3Val ){
                console.log("winner", pos1Val);
                disableBoxes();
                showWinner(pos1Val);
            }
        }
    }
};

newGamebtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

