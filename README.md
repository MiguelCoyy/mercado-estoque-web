# 🛒 Mercado Estoque Web

Sistema web desenvolvido em **Spring Boot + HTML/CSS/JavaScript**, com integração completa entre **front-end e back-end**, utilizando arquitetura **MVC** e **API REST**.

Projeto acadêmico com foco em CRUD, integração REST e autenticação básica.

---

## 🚀 Tecnologias Utilizadas

### Back-end

* Java 17
* Spring Boot
* Spring Web (REST)
* Spring Data JPA
* Maven
* MySQL

### Front-end

* HTML5
* CSS3
* JavaScript (Fetch API)

---

## 📁 Estrutura do Projeto

```
mercado-estoque-web
├── src/main/java/com/mercadoestoque/mercado_estoque_web
│   ├── controller
│   │   ├── ProdutoController.java
│   │   └── LoginController.java
│   ├── model
│   │   ├── Produto.java
│   │   └── Usuario.java
│   ├── repository
│   │   ├── ProdutoRepository.java
│   │   └── UsuarioRepository.java
│   ├── service
│   │   └── ProdutoService.java
│   └── MercadoEstoqueWebApplication.java
│
├── src/main/resources
│   ├── static
│   │   ├── pages
│   │   │   ├── login.html
│   │   │   ├── produtos.html
│   │   │   └── cadastro-produto.html
│   │   ├── js
│   │   │   └── produto.js
│   │   └── css
│   │       └── style.css
│   └── application.properties
└── pom.xml
```

---

## 🔗 Endpoints da API

### 📦 Produtos

| Método | Endpoint        | Descrição                |
| ------ | --------------- | ------------------------ |
| GET    | `/produto`      | Lista todos os produtos  |
| POST   | `/produto`      | Cadastra um novo produto |
| PUT    | `/produto/{id}` | Atualiza um produto      |
| DELETE | `/produto/{id}` | Remove um produto        |

### 🔐 Login

| Método | Endpoint | Descrição               |
| ------ | -------- | ----------------------- |
| POST   | `/login` | Autenticação de usuário |

---

## 🖥️ Telas do Sistema

* 🔐 **Login** (`login.html`)
* 📋 **Lista de Produtos** (`produtos.html`)
* ➕ **Cadastro de Produto** (`cadastro-produto.html`)

O acesso às telas protegidas é controlado via `localStorage` após login.


## 🔒 Observações de Segurança

* O login valida usuário e senha no banco de dados
* As senhas estão em texto puro (apenas para fins acadêmicos)
* Em ambiente real, recomenda-se o uso de **BCrypt** para criptografia

---

## 📌 Status do Projeto

✔️ CRUD completo de produtos
✔️ Integração front-end com API REST
✔️ Login funcional
✔️ Arquitetura MVC aplicada

