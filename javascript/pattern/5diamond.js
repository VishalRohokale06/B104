function printDiamond(n) {
    for(let i=1;i<=(2*n-1);i++){
        let line = ""
        if(i<=n){
            for(let sp=1;sp<=n-i;sp++){
            line += " "
            }
            for(let j=1;j<=i;j++){
            line += "* "
            }
        }else{
            for(let sp=1; sp<=i-n;sp++){
                line += " "
            }
            for(let j=1;j<=(2*n-i);j++){
                line+="* "
            }
        }
        console.log(line)
        
    }
}

printDiamond(5)