let somaMedia = 0
let somaPeso = 0
for (let i=1; i<=7; i++){
let idade = parseInt(prompt("Digite a idade da pessoa"))
somaMedia = somaMedia + idade
let peso = parseFloat(prompt("Digite o peso da pessoa"))
if(peso>=90){
    let somaPeso= somaPeso + 1
}
}
media = somamedia/i
alert(`A média de idades é ${media} e o número de pessoas com mais de 90 kg é ${somaPeso}`)