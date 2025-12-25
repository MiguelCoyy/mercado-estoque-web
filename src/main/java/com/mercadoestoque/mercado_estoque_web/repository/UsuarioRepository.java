package com.mercadoestoque.mercado_estoque_web.repository;

import com.mercadoestoque.mercado_estoque_web.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByLoginAndSenha(String login, String senha);
}
