const inpParaElmt = document.getElementById("inputPara")
const resultElmt = document.getElementById("result")

console.log("Input Element:", inpParaElmt)
console.log("Result Element:", resultElmt)

function toCapitalize(){
    console.log("Button Clicked")
    const str = inpParaElmt.value
    resultElmt.textContent = str.toUpperCase()
}

function toSmallCase(){
    const str = inpParaElmt.value
    resultElmt.textContent = str.toLowerCase()
}

function toTitleCase(){
    const str = inpParaElmt.value
    let result = str.split(" ")
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");

    resultElmt.textContent = result
}

function countSpaces(){
    const str = inpParaElmt.value
    let spacesInStr = 0
    const len = str.length
    for(let i=0;i<len;i++){
        if(str.charAt(i) == " "){
            spacesInStr++;
        }
    }
    resultElmt.textContent = spacesInStr
}

function replaceSpaceWithHypen(){
    const str = inpParaElmt.value
    newStrArray = str.split(" ")
    newStr = newStrArray.join("-")
    resultElmt.textContent = newStr
}

function countLines(){
    const str = inpParaElmt.value
    let countLines = 0
    const len = str.length
    for(i=0;i<len;i++){
        if(str.charAt(i) == "\n"){
            countLines++
        }
    }
    resultElmt.textContent = countLines + 1
}


function countVowels(){
    const str = inpParaElmt.value
    let vowelCount = 0
    const vowels = "aeiouAEIOU"
    len = str.length
    for(let i=0; i<len;i++){
        if(vowels.includes(str.charAt(i))){
            vowelCount++;
        }
    }
    resultElmt.textContent = vowelCount
}

function countConsonents(){
    const str = inpParaElmt.value
    let vowelCount = 0
    const vowels = "aeiouAEIOU"
    len = str.length
    for(let i=0; i<len;i++){
        if(!vowels.includes(str.charAt(i)) && (str.charAt(i) != " ")){
            console.log(str.charAt(i))
            vowelCount++;
        }
    }
    resultElmt.textContent = vowelCount
}

function sortTheString(){
    const str = inpParaElmt.value

    sortedStr = ""
    sortedStr = str.split(" ").sort().join(" ")

    resultElmt.textContent = sortedStr
}

function reverseString(){
    const str = inpParaElmt.value
    // let rev = " "

    // for(i=str.length-1;i>=0;i--){
    //     rev += str[i]
    // }
    // resultElmt.textContent = rev
    resultElmt.textContent = str.split("").reverse().join("");
}


function checkPalidrome(){
    let str = inpParaElmt.value
    str = str.toLowerCase().replaceAll(" ","")

    let rev = ""

    for(i=str.length-1;i>=0;i--){
        rev += str[i]
    }
    if(str === rev )
        resultElmt.textContent = 'True'
    else
        resultElmt.textContent = 'False'
}

function revStringKWsame(){
     const str = inpParaElmt.value
    let word = str.split(" ")
    let rev = " "

    for(i=word.length-1;i>=0;i--){
        rev += word[i]+" "
    }
    resultElmt.textContent = rev.trim()
}