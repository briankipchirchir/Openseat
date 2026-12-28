package com.threadsclone.backend.controller;

import com.threadsclone.backend.dto.AuthRequest;
import com.threadsclone.backend.dto.MessageResponse;
import com.threadsclone.backend.model.User;
import com.threadsclone.backend.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<MessageResponse> register(@Valid @RequestBody AuthRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(new MessageResponse("That username is already taken."));
        }
        // Plain-text storage: fine for this clone/demo, not for real users.
        // Swap in a hashed password (e.g. BCryptPasswordEncoder) before this goes further.
        User user = new User(request.getUsername(), request.getPassword());
        userRepository.save(user);
        return ResponseEntity.ok(new MessageResponse("Account created."));
    }

    @PostMapping("/login")
    public ResponseEntity<MessageResponse> login(@Valid @RequestBody AuthRequest request) {
        return userRepository.findByUsername(request.getUsername())
                .filter(user -> user.getPassword().equals(request.getPassword()))
                .map(user -> ResponseEntity.ok(new MessageResponse("Logged in.")))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(new MessageResponse("Incorrect username or password.")));
    }
}
