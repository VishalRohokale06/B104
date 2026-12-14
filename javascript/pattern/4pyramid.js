function printPyramid(n) {
    for(let i=1;i<=n;i++){
        let line = ""
        for(let sp=1;sp<=n-i;sp++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
}

printPyramid(5)