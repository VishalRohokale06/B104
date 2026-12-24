let show = document.getElementById("show");

for(let i=0;i<=9;i++){
    document.getElementById(i.toString()).addEventListener("click",()=>{
        show.value += i;
    })
}

document.getElementById("clear").addEventListener("click",()=>{
    show.value = "";
})

document.getElementById("add").addEventListener("click",()=>{
    show.value += "+";
})

document.getElementById("sub").addEventListener("click",()=>{
    show.value += "-";
})

document.getElementById("mul").addEventListener("click",()=>{
    show.value += "*";
})

document.getElementById("divide").addEventListener("click",()=>{
    show.value += "/";
})

document.getElementById("result").addEventListener("click",()=>{
    let expression = show.value;

    if(expression.includes("+")){
        numbers = expression.split("+");
        show.value = Number(numbers[0]) + Number(numbers[1]);
    }else if(expression.includes("-")){
        numbers = expression.split("-");
        show.value = Number(numbers[0]) - Number(numbers[1]);
    }else if(expression.includes("*")){
        numbers = expression.split("*");
        show.value = Number(numbers[0]) * Number(numbers[1]);
    }else if(expression.includes("/")){
        numbers = expression.split("/");
        show.value = Number(numbers[0]) / Number(numbers[1]);
    }else{
        show.value = expression;
    }
})