//Money Recieved
let pocketMoney = 100;
let extraMoney = 50;

//Money Spent
let snacks = 30;
let toys = 40;

//Calculate Money
let totalMoney = pocketMoney + extraMoney;
let expenses = snacks + toys;
let savings = totalMoney - expenses;

//Display the Results
document.getElementById("display").innerHTML = ("Total Money: Rs. " + totalMoney);
document.getElementById("display2").innerHTML = ("Total Expenses: Rs. " + expenses);
document.getElementById("display3").innerHTML = ("Remain Money: Rs. " + savings);