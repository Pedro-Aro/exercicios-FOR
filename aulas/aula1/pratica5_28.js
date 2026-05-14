let idoso = 0
let adulto = 0
let jovem = 0
let crianca = 0
let feminino = 0
let masculino = 0
for(let i=1; i<=15;i++){
    let idade = parseInt(prompt("Digite uma idade"))
    if(idade <= 12){
        crianca = crianca + 1
    }
    else{ if(idade>=13 && idade<=19){
        jovem = jovem + 1
    }
    else{ if(idade>=20 && idade<=60){
        adulto = adulto + 1
    }
        else{
            idoso = idoso+1
        }

    }}
}
for(let j=1; j<=10; j++){
    let sexo = prompt('Digite o sexo (M ou F):').toLowerCase()
    if(sexo=='f')
        feminino++
    
    else{
         if(sexo=='m'){
           masculino++
    }
    else{
        alert(`Genêro não identificado!`)
    }
    }
}


   
alert(`Existem ${crianca} crianças, ${jovem} jovens, ${adulto} adultos e ${idoso} idosos.`)
alert(`Existem ${masculino} homens e ${feminino} mulheres.`)