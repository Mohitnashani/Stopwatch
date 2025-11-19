let[seconds,minutes,hours]=[0,0,0];
let displaytime=document.querySelector(".timer-display");

function stopwatch(){
    seconds++;
    if(seconds==60){
        seconds=0;
        minutes++;
        if(minutes==60){
            minutes=0;
            hours++
        }
    }
    displaytime.innerHTML=hours+":"+minutes+":"+seconds
}
function watchstart(){
    setInterval(stopwatch,1000)
}
document.getElementById("start").addEventListener("click", watchstart);