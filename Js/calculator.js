const display = document.getElementById('display');
const res = document.getElementById('result');


function appendToDisplay(input){
    display.value += input;
    res.value = eval(display.value)
}

function Calculate(){
    try {
        display.value = eval(display.value)
        res.value = eval(display.value)
    } catch (error) {
        display.value = "Math error"
        res.value = "Math error"
    }
}

function ClearDisplay() {
    display.value = " ";
    res.value = " ";
}

function deleted(){
    display.value = display.value.toString().slice(0, -1);
    res.value = res.value.toString().slice(0, -1);
}
function percentage(){
    try {
        display.value = eval(display.value)/100
        res.value = eval(display.value)/100
    } catch (error) {
        display.value = "Math error"
        res.value = "Math error"
    }
}


