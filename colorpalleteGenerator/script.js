
function generatePallete(){
  const boxes= document.getElementsByClassName("box");
  const hex="0123456789ABCDEF";
  for(let i=0;i<boxes.length;i++){
    let color="#";
    for(let j=0;j<6;j++){
        color+=hex[Math.ceil(Math.random()*16)];
    }
    boxes[i].style.backgroundColor=color;
    // boxes[i].innerText=color;
    boxes[i].dataset.color=color;
  }
}
const boxes=document.getElementsByClassName("box");
for(let i=0;i<boxes.length;i++){
        boxes[i].addEventListener("click",function (){
            const colorcode=this.dataset.color;
            navigator.clipboard.writeText(colorcode);
            alert(colorcode+"copied to clipboard");
        })
}
const butt=document.getElementsByClassName("head")[0];
butt.addEventListener("click", generatePallete)

