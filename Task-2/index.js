let count=0;
let display=document.getElementById("count");
function incBtn(){
    count++;
    display.textContent=count;

}
function reBtn(){
    count=0;
    display.textContent=count;

}
function decBtn(){
    if(count>0){
        count--;
        display.textContent=count;
    }
    

}