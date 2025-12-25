document.addEventListener("DOMContentLoaded", () => {
    const tbody = document.querySelector("tbody");
    if (!tbody) return; // só roda na tela de listagem

    fetch("http://localhost:8080/produto")
        .then(res => res.json())
        .then(produtos => {
            tbody.innerHTML = "";

            produtos.forEach(p => {
                const row = `
                    <tr>
                        <td>${p.nome}</td>
                        <td>${p.quantidade}</td>
                        <td>R$ ${Number(p.preco).toFixed(2)}</td>
                        <td>
                            <button onclick="editarProduto(${p.id})">✏️ Editar</button>
                            <button onclick="excluirProduto(${p.id})">🗑️ Excluir</button>
                        </td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });
        });
});

function excluirProduto(id) {
    fetch(`http://localhost:8080/produto/${id}`, { method: "DELETE" })
        .then(() => {
            alert("Produto excluído!");
            location.reload();
        });
}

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
    .then(res => {
        if (!res.ok) throw new Error();
        alert("Produto atualizado com sucesso!");
        location.reload();
    });
}
