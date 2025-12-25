package com.mercadoestoque.mercado_estoque_web.controller;

import com.mercadoestoque.mercado_estoque_web.model.Produto;
import com.mercadoestoque.mercado_estoque_web.service.ProdutoService;

import org.springframework.web.bind.annotation.*;
import java.util.List;


@RestController
@RequestMapping("/produto")
@CrossOrigin(origins = "*")
public class ProdutoController {

    private final ProdutoService service;

    public ProdutoController(ProdutoService service) {
        this.service = service;
    }

    @PostMapping
    public Produto cadastrar(@RequestBody Produto produto) {
        return service.salvar(produto);
    }

    @GetMapping
    public List<Produto> listar() {
        return service.listarTodos();
    }
    
@DeleteMapping("/{id}")
public void excluir(@PathVariable Long id) {
    service.excluir(id);
}

@PutMapping("/{id}")
public Produto atualizar(@PathVariable Long id, @RequestBody Produto produto) {
    return service.atualizar(id, produto);
}



}
