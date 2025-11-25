let display=document.getElementById("dis-play");
// console.log(display)

function appendValue(value){
    display.value+=value
}

function calculate() {
    try {
        display.value = eval(display.value);//Actually performs the maths    eval() = function that reads a string and executes it like JavaScript code.
        // eval("2 + 3");  it will be in string always and tha output is 5 and the result is in number not in string 
    } catch {
        display.value = "Error";
    }
}

function clearDisplay() {
    display.value = "";
}
