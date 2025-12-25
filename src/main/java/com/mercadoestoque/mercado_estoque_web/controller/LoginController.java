package com.mercadoestoque.mercado_estoque_web.controller;

import com.mercadoestoque.mercado_estoque_web.model.Usuario;
import com.mercadoestoque.mercado_estoque_web.repository.UsuarioRepository;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;


@RestController
@RequestMapping("/login")
@CrossOrigin(origins = "*")
public class LoginController {

    private final UsuarioRepository repository;

    public LoginController(UsuarioRepository repository) {
        this.repository = repository;
    }

@PostMapping
public ResponseEntity<?> login(@RequestBody Usuario usuario) {

    return repository
        .findByLoginAndSenha(usuario.getLogin(), usuario.getSenha())
        .<ResponseEntity<?>>map(u -> ResponseEntity.ok(u))
        .orElseGet(() -> ResponseEntity
            .status(HttpStatus.UNAUTHORIZED)
            .body("Usuário ou senha inválidos"));
}

}
