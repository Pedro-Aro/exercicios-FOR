let somaIdade = 0
let media
let contador = 0
for(let i = 1; i>0;i++){
    let idade = parseInt(prompt("Digite uma idade para calcular a média (0 para parar):"))
    somaIdade = somaIdade+idade
    if(idade==0){
        media=somaIdade/contador
        i=-5
    }
    else{
        contador++
    }
}
alert(`A média de idades é ${media} `)