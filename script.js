let formulario = document.getElementById("formCadastro");
let listaClientes = document.getElementById("listaClientes");

let modal = document.getElementById("modal");
let dadosModal = document.getElementById("dadosModal");
let fecharModal = document.getElementById("fecharModal");

let clientes = JSON.parse(localStorage.getItem("clientes")) || [];


function abrirModal(cliente) {

    dadosModal.innerHTML = "<h2>Dados do cliente</h2>" +
    "<p><strong>Tutor:</strong> " + cliente.tutor + "</p>" +
    "<p><strong>Telefone:</strong> " + cliente.telefone + "</p>" +
    "<p><strong>Endereço:</strong> " + cliente.endereco + "</p>" +
    "<p><strong>Data:</strong> " + cliente.data + "</p>" +
    "<p><strong>Animal:</strong> " + cliente.animal + "</p>" +
    "<p><strong>Idade:</strong> " + cliente.idade + "</p>" +
    "<p><strong>Porte:</strong> " + cliente.porte + "</p>"
    "<p><strong>Sexo:</strong> " + cliente.sexo + "</p>";

    modal.style.display = "flex";
}


fecharModal.addEventListener("click", function() {

    modal.style.display = "none";

});


function mostrarClientes() {

    listaClientes.innerHTML = "";

    for (let i = 0; i < clientes.length; i++) {

        let card = document.createElement("article");

        card.classList.add("card");

        card.innerHTML =
            "<h3>🐾 " + clientes[i].animal + "</h3>" +
            "<p class='atendimento'><strong>📅 Atendimento:</strong> " + clientes[i].data + "</p>";


        card.addEventListener("click", function() {
            abrirModal(clientes[i]);

        });
        listaClientes.appendChild(card);

    }

}


mostrarClientes();


formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();
    let cliente = {
        tutor: document.getElementById("nomeTutor").value,
         elefone: document.getElementById("telefone").value,
        endereco: document.getElementById("endereco").value,
        data: document.getElementById("dataAtendimento").value,
        animal: document.getElementById("nomeAnimal").value,
        dataNascimento: document.getElementById("dataNascimento").value,
        porte: document.getElementById("porte").value,
        sexo: document.getElementById("sexo").value,
    };


    clientes.push(cliente);


    localStorage.setItem("clientes", JSON.stringify(clientes));


    mostrarClientes();


    formulario.reset();


    alert("Cliente cadastrado com sucesso!");

});

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

let botoes = document.querySelectorAll(".adicionar");

for(let i = 0; i < botoes.length; i++) {

  botoes[i].addEventListener("click", function() {

    let produto = {
      nome: botoes[i].dataset.produto
    };

    produtos.push(produto);

    localStorage.setItem("produtos", JSON.stringify(produtos));

    alert(produto.nome + " adicionado ao carrinho!");

});

}

