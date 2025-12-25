package com.mercadoestoque.mercado_estoque_web.repository;

import com.mercadoestoque.mercado_estoque_web.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;


public interface ProdutoRepository extends JpaRepository<Produto, Long> {
}
