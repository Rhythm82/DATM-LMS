package com.datmlib.lms.controller;

import com.datmlib.lms.dto.LoginResponse;
import com.datmlib.lms.dto.RegisterResponse;
import com.datmlib.lms.dto.StudentLoginRequest;
import com.datmlib.lms.dto.StudentRegisterRequest;
import com.datmlib.lms.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/student/register")
    public ResponseEntity<RegisterResponse> registerStudent(@Valid @RequestBody StudentRegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerStudent(request));
    }

    @PostMapping("/librarian/register")
    public ResponseEntity<RegisterResponse> registerLibrarian(@Valid @RequestBody StudentRegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerLibrarian(request));
    }

    @PostMapping("/student/login")
    public LoginResponse loginStudent(@Valid @RequestBody StudentLoginRequest request) {
        return authService.loginStudent(request);
    }

    @PostMapping("/librarian/login")
    public LoginResponse loginLibrarian(@Valid @RequestBody StudentLoginRequest request) {
        return authService.loginLibrarian(request);
    }
}