let nota = document.getElementById("nota");
let botao1 = document.getElementById("btnAdd");
let botao2 = document.getElementById("btnMedia");
let caixa = document.querySelector(".caixa");
let media = document.getElementById("media");
let notas = [];
let qtd = 1;

botao1.addEventListener("click", ()=> {
    if (isNaN(nota.value) || nota.value < 0 || nota.value >10) {
        alert("“A nota digitada é inválida, por favor, insira uma nota válida");
    } else if (nota.value == "") {
        alert("Por favor, insira uma nota");
    } else {
        let n1 = nota.value;

        notas.push(Number(n1));
        caixa.innerText += "A nota "+ qtd +" foi " + n1 + "\n";
        qtd ++;
    }
})

botao2.addEventListener("click", ()=> {
    let total = 0;
    for(let i=0; i<notas.length;i++) {
        total += notas[i];
    }
    let result = total/notas.length;
    media.textContent = result.toFixed(2);
})