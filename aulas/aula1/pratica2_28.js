let num;
let produtoNum = 1;

for(let i = 1; i <=10; i++){
    num = parseInt(prompt("Digite um número:"))
    produtoNum *= num
}
alert(`O produto é ${produtoNum}`)