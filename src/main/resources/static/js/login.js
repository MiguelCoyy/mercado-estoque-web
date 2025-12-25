document.getElementById("formLogin").addEventListener("submit", e => {
    e.preventDefault();

    const login = document.getElementById("login").value;
    const senha = document.getElementById("senha").value;

    fetch("http://localhost:8080/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, senha })
    })
    .then(res => {
        if (!res.ok) throw new Error("Login inválido");
        return res.json();
    })
    .then(() => {
        window.location.href = "produtos.html";
    })
    .catch(() => alert("Usuário ou senha incorretos"));
});
