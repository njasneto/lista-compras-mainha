const itens = [
  { nome: "Bisteca de porco", qtd: "1kg", semanas: [1,2,3,4] },
  { nome: "Carne de boi", qtd: "1kg", semanas: [1,2,3,4] },
  { nome: "Frango c/ osso", qtd: "5kg", semanas: [1,2,3,4] },
  { nome: "Peixe", qtd: "1kg", semanas: [1,2,3] },

  { nome: "Charque", qtd: "1kg", semanas: [1,3] },
  { nome: "Salsicha", qtd: "1kg", semanas: [1,3] },
  { nome: "Fígado", qtd: "1kg", semanas: [1,3] },
  { nome: "Alface", qtd: "1 pé", semanas: [1,3] },

  { nome: "Tomate", qtd: "1,25kg", semanas: [1,2,3,4] },
  { nome: "Cebola", qtd: "1,25kg", semanas: [1,2,3,4] },
  { nome: "Batata inglesa", qtd: "1,25kg", semanas: [1,2,3,4] },
  { nome: "Cenoura", qtd: "0,5kg", semanas: [1,2,3,4] },
  { nome: "Couve", qtd: "1 pé", semanas: [1,2,3,4] },
  { nome: "Macaxeira", qtd: "2,5kg", semanas: [1,2,3,4] },
];

let semanaAtual = 1;
let checks = JSON.parse(localStorage.getItem("checks")) || {};

function trocarSemana(n) {
  semanaAtual = n;
  render();
}

function alternar(nome) {
  const chave = `s${semanaAtual}-${nome}`;
  checks[chave] = !checks[chave];
  localStorage.setItem("checks", JSON.stringify(checks));
  render();
}

function render() {
  const div = document.getElementById("lista");
  div.innerHTML = "";

  itens.filter(i => i.semanas.includes(semanaAtual))
       .forEach(item => {
        const chave = `s${semanaAtual}-${item.nome}`;

        const linha = document.createElement("div");
        linha.className = "item";

        const nome = document.createElement("span");
        nome.textContent = item.nome;
        if (checks[chave]) nome.classList.add("riscado");

        const qtd = document.createElement("span");
        qtd.textContent = item.qtd;

        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = !!checks[chave];
        box.onchange = () => alternar(item.nome);

        linha.appendChild(box);
        linha.appendChild(nome);
        linha.appendChild(qtd);

        div.appendChild(linha);
       });
}

render();
