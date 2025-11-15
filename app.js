let boxes=document.querySelectorAll(".box");
let btn=document.querySelector("#reset");
let msgcontainer=document.querySelector(".msg-container");
let newbt=document.querySelector("#newbtn");
let msg=document.querySelector("#msg");



let turn0=true;

const winpattern =[

    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];





boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        if (turn0===true) {
            box.innerText="X";
            turn0=false;
            
        } else {
            box.innerText="0";
            turn0=true;
            
        }
        box.disabled=true;
        checkwinner();

    });


    
    let checkwinner=()=>{
        for (let pattern of winpattern) {
            
            let pos1=boxes[pattern[0]].innerText;
            let pos2=boxes[pattern[1]].innerText;
            let pos3=boxes[pattern[2]].innerText;

            if(pos1!=="" && pos2!=="" && pos3!==""){
                if (pos1===pos2 && pos2===pos3) {
                    console.log("winner",pos1);
                    showwinner(pos1);
                    
                } 
            }

            
        }
        
    }
    
});

const showwinner=(winner)=>{
    msg.innerText=`Congratulations!Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disablebtn();
    
}


const disablebtn=()=>{
    for (let box of boxes) {
     box.disabled=true;
     

     
    }
 };


const reset=() => {
    turn0 = true;

  for (let box of boxes) {
        box.disabled=false;
        box.innerText="";
        

        
       }
    msgcontainer.classList.add("hide");
};


btn.addEventListener("click",reset);
newbt.addEventListener("click",reset);