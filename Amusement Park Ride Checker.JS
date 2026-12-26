let myName = "Tanmay";
let height = 145;
let canRide = height >= 120;

document.getElementById("display").innerHTML = ("Welcome, " + myName);
document.getElementById("display2").innerHTML = ("Height: " + height + " cm");

if (canRide) {
    document.getElementById("display3").innerHTML = ("Enjoy the Roller Coaster!");
} else {
    document.getElementById("display3").innerHTML = ("You are not tall enough yet.");
}