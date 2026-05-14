let maior = -99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
for (let i=1; i<=5; i++){
    let num = parseFloat(prompt("Digite um número"))
    if (num>maior){
     maior = num
    }
}
alert(`O maior número digitado foi ${maior}`)