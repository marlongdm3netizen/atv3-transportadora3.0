let entregas = JSON.parse(localStorage.getItem("entregas")) || [];

/* CADASTRO */

const formulario = document.getElementById("formulario");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const cliente = document.getElementById("cliente").value;

        const destino = document.getElementById("destino").value;

        const produto = document.getElementById("produto").value;

        const data = document.getElementById("dataEntrega").value;

        const prioridade = document.getElementById("prioridade").value;

        if (
            cliente === "" ||
            destino === "" ||
            produto === "" ||
            data === ""
        ) {

            alert("Preencha todos os campos!");

            return;

        }

        const novaEntrega = {

            cliente,
            destino,
            produto,
            data,
            prioridade,

            status: "Pendente"

        };

        entregas.push(novaEntrega);

        localStorage.setItem(
            "entregas",
            JSON.stringify(entregas)
        );

        alert("Entrega cadastrada com sucesso!");

        formulario.reset();

    });

}

/* MOSTRAR ENTREGAS */

function carregarEntregas() {

    const tabela = document.getElementById("tabelaEntregas");

    if (!tabela) return;

    tabela.innerHTML = "";

    entregas.forEach(function(entrega, index) {

        let classeStatus = "";

        if (entrega.status === "Pendente") {
            classeStatus = "status-pendente";
        }

        if (entrega.status === "Em rota") {
            classeStatus = "status-rota";
        }

        if (entrega.status === "Entregue") {
            classeStatus = "status-entregue";
        }

        const linha = document.createElement("tr");

        linha.innerHTML = `

            <td>${entrega.cliente}</td>

            <td>${entrega.produto}</td>

            <td>${entrega.destino}</td>

            <td>${entrega.data}</td>

            <td>${entrega.prioridade}</td>

            <td>

                <select
                    class="form-select"
                    onchange="alterarStatus(${index}, this.value)"
                >

                    <option
                        ${entrega.status === "Pendente" ? "selected" : ""}
                    >
                        Pendente
                    </option>

                    <option
                        ${entrega.status === "Em rota" ? "selected" : ""}
                    >
                        Em rota
                    </option>

                    <option
                        ${entrega.status === "Entregue" ? "selected" : ""}
                    >
                        Entregue
                    </option>

                </select>

            </td>

            <td class="${classeStatus}">
                ${entrega.status}
            </td>

            <td>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="excluirEntrega(${index})"
                >
                    Excluir
                </button>

            </td>

        `;

        tabela.appendChild(linha);

    });

}

/* ALTERAR STATUS */

function alterarStatus(index, novoStatus) {

    entregas[index].status = novoStatus;

    localStorage.setItem(
        "entregas",
        JSON.stringify(entregas)
    );

    carregarEntregas();

}

/* EXCLUIR */

function excluirEntrega(index) {

    const confirmar = confirm(
        "Deseja excluir esta entrega?"
    );

    if (confirmar) {

        entregas.splice(index, 1);

        localStorage.setItem(
            "entregas",
            JSON.stringify(entregas)
        );

        carregarEntregas();

    }

}

/* BUSCA */

const campoBusca = document.getElementById("campoBusca");

if (campoBusca) {

    campoBusca.addEventListener("keyup", function() {

        const texto = campoBusca.value.toLowerCase();

        const linhas = document.querySelectorAll(
            "#tabelaEntregas tr"
        );

        linhas.forEach(function(linha) {

            const cliente = linha.children[0]
                .textContent
                .toLowerCase();

            if (cliente.includes(texto)) {

                linha.style.display = "";

            } else {

                linha.style.display = "none";

            }

        });

    });

}

/* DASHBOARD */

const totalEntregas = document.getElementById("totalEntregas");

const totalPendentes = document.getElementById("totalPendentes");

const totalEntregues = document.getElementById("totalEntregues");

if (totalEntregas) {

    totalEntregas.innerText = entregas.length;

    totalPendentes.innerText = entregas.filter(
        entrega => entrega.status === "Pendente"
    ).length;

    totalEntregues.innerText = entregas.filter(
        entrega => entrega.status === "Entregue"
    ).length;

}

/* INICIAR */

carregarEntregas();