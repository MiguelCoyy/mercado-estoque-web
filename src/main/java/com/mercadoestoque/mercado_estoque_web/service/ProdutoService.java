package com.mercadoestoque.mercado_estoque_web.service;

import com.mercadoestoque.mercado_estoque_web.model.Produto;
import com.mercadoestoque.mercado_estoque_web.repository.ProdutoRepository;

import org.springframework.stereotype.Service;
import java.util.List;


@Service
public class ProdutoService {

    private final ProdutoRepository repository;

    public ProdutoService(ProdutoRepository repository) {
        this.repository = repository;
    }

    public Produto salvar(Produto produto) {
        return repository.save(produto);
    }

    public List<Produto> listarTodos() {
        return repository.findAll();
    }
    
public void excluir(Long id) {
    repository.deleteById(id);
}

public Produto atualizar(Long id, Produto novo) {
    Produto existente = repository.findById(id)
        .orElseThrow(() -> new RuntimeException("Produto não encontrado"));

    existente.setNome(novo.getNome());
    existente.setQuantidade(novo.getQuantidade());
    existente.setPreco(novo.getPreco());

    return repository.save(existente);
}



}
