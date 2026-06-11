package com.datmlib.lms.service;

import com.datmlib.lms.dto.LoginResponse;
import com.datmlib.lms.dto.RegisterResponse;
import com.datmlib.lms.dto.StudentLoginRequest;
import com.datmlib.lms.dto.StudentRegisterRequest;
import com.datmlib.lms.entity.Role;
import com.datmlib.lms.entity.User;
import com.datmlib.lms.repository.UserRepository;
import com.datmlib.lms.security.JwtService;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public RegisterResponse registerStudent(StudentRegisterRequest request) {
        registerUser(request, Role.STUDENT);
        return new RegisterResponse("Student registered successfully");
    }

    public RegisterResponse registerLibrarian(StudentRegisterRequest request) {
        registerUser(request, Role.LIBRARIAN);
        return new RegisterResponse("Librarian registered successfully");
    }

    private void registerUser(StudentRegisterRequest request, Role role) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email is already registered");
        }
        if (userRepository.existsByRollNumber(request.getRollNumber())) {
            throw new IllegalArgumentException("Roll number is already registered");
        }

        User user = new User();
        user.setName(request.getName());
        user.setRollNumber(request.getRollNumber());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);
        user.setBlocked(false);

        userRepository.save(user);
    }

    public LoginResponse loginStudent(StudentLoginRequest request) {
        return loginByRole(request, Role.STUDENT, "This student account is blocked");
    }

    public LoginResponse loginLibrarian(StudentLoginRequest request) {
        return loginByRole(request, Role.LIBRARIAN, "This librarian account is blocked");
    }

    private LoginResponse loginByRole(StudentLoginRequest request, Role role, String blockedMessage) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        if (user.getRole() != role || !passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("Invalid email or password");
        }

        if (user.isBlocked()) {
            throw new IllegalStateException(blockedMessage);
        }

        String token = jwtService.generateToken(user);
        return new LoginResponse(token, user.getRole().name(), user.getName(), user.getEmail());
    }
}
