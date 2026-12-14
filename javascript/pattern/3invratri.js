function printSquare(n) {
    for(let i=n;i>0;i--){
        line = " "
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
}

printSquare(5)