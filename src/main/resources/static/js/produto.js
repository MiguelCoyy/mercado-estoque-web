document.addEventListener("DOMContentLoaded", () => {

    // ===== CADASTRO =====
    const form = document.getElementById("formProduto");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const nome = document.getElementById("nomeProduto").value;
            const quantidade = document.getElementById("quantidade").value;
            const preco = document.getElementById("preco").value;

            if (!nome || quantidade <= 0 || preco <= 0) {
                alert("Preencha todos os campos corretamente!");
                return;
            }

            fetch("http://localhost:8080/produto", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nome, quantidade, preco })
            })
            .then(res => {
                if (!res.ok) throw new Error("Erro ao cadastrar");
                alert("Produto cadastrado com sucesso!");
                window.location.href = "produtos.html";
            })
            .catch(() => alert("Erro ao cadastrar produto"));
        });
    }

    // ===== LISTAGEM =====
    const tbody = document.querySelector("tbody");
    if (tbody) {
        fetch("http://localhost:8080/produto")
            .then(res => res.json())
            .then(produtos => {
                tbody.innerHTML = "";
                produtos.forEach(p => {
                    tbody.innerHTML += `
                        <tr>
                            <td>${p.nome}</td>
                            <td>${p.quantidade}</td>
                            <td>R$ ${Number(p.preco).toFixed(2)}</td>
                            <td>
                                <button onclick="editarProduto(${p.id})">✏️</button>
                                <button onclick="excluirProduto(${p.id})">🗑️</button>
                            </td>
                        </tr>
                    `;
                });
            });
    }
});

// ===== EXCLUIR =====
function excluirProduto(id) {
    fetch(`http://localhost:8080/produto/${id}`, { method: "DELETE" })
        .then(() => location.reload());
}

// ===== EDITAR =====
function editarProduto(id) {
    const nome = prompt("Novo nome:");
    const quantidade = prompt("Nova quantidade:");
    const preco = prompt("Novo preço:");

    if (!nome || quantidade <= 0 || preco <= 0) {
        alert("Dados inválidos");
        return;
    }

    fetch(`http://localhost:8080/produto/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, quantidade, preco })
    })
    .then(() => location.reload());
}
