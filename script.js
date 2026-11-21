function updateClock(){
    //finds the clock element in the html.
    const clock = document.getElementById("clock");
    //displays the current time
    if(clock){
        clock.textContent = new Date().toLocaleTimeString();
    }
}
 //calls the clock function immediately.
updateClock();
// repeats the clock evry one second(1000 milliseconds).
setInterval(updateClock, 1000);
