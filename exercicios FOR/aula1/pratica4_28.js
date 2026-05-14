let menorNum = 9999999999999
for (let i=1; i<=8; i++){
    let num = parseFloat(prompt("Digite a idade de uma pessoa"))
    if (menorNum>num){
        menorNum = num
    }
}
alert(`O menor número é ${menorNum}`)