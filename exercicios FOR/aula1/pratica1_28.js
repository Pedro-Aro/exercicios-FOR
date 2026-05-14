let soma = 0
for (let i = 1; i<=5; i++){
    let num = parseFloat(prompt("Digite um número para ser somado, para descobrir uma média."))
    soma = soma+num
}
let media = soma/5
alert(`A média dos números é ${media} e a soma é ${soma}`)