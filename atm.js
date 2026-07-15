const prompt = require("prompt-sync")();

let initial_balance = 10000

console.log("1. Deposit \n2. Withdraw\n3. Check Balance\n4. Exit");

user = prompt("Hey Sir/Madam What you want to do Deposit , Withdraw , Check Balance , Exit:")

if(user == "Deposit"){
    // console.log(typeof("Deposit"));
    
    let deposit = Number(prompt("How much you want to Deposit Sir/Madam:"))
    balance =(initial_balance += Number(deposit));
    console.log("Proceeding....");
    console.log(`Now your total Balance is ${balance}`);
    
}
else if(user == "Withdraw"){
    let withdraw = Number(prompt("How much you want to Withdraw Sir/Madam:"))
    if (withdraw >= initial_balance) {
        console.log("Your Balance is not sufficient enough.");
        
    }
    else{
        console.log("Your Application is submitted, Be Patient Sir/Madam");
        total_amount = initial_balance - withdraw
        console.log(`Your Remaining Balance is ${total_amount}`);
    }
}
else if(user == "Check Balance"){
    console.log(initial_balance);
}
else if(user == "Exit"){
    console.log("Closing....");
}
else{
    console.log("Invalid Option");
    
}
