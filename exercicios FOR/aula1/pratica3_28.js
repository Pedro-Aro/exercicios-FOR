let produtoNum = 1
let somaNum = 0
for (let i=1; i<=10; i++){
    let num = parseFloat(prompt('Digite um número'))
    if(num%2==0){
        somaNum=somaNum+num
    }
    else{
        produtoNum *= num
    }
}
alert(`A soma dos pares é ${somaNum} e o produto dos ímpares é ${produtoNum}`)