function greetings(){

    var greeting; // null variable
    var hour=new Date().getHours(); // date object
    var minute=new Date().getMinutes();

    if (hour<10){
        greeting="Good Morning";
    }
    else if (hour<20){
        greeting="Good Day";
    }
    else{
        greeting="Good Evening";
    }

    document.getElementById("hour").innerHTML=`Current time is: ${hour}:${minute}`;

    document.getElementById("greetings").innerHTML= `${greeting}`;
}