package com.threadsclone.backend.controller;

import com.threadsclone.backend.dto.AuthRequest;
import com.threadsclone.backend.dto.MessageResponse;
import com.threadsclone.backend.model.User;
import com.threadsclone.backend.repository.SponsorshipRequestRepository;
import com.threadsclone.backend.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

// There's no separate admin account system here — "admin" is just a boolean column
// on an existing app_user row, set directly in Supabase's table editor (not through
// any app UI or signup flow). This endpoint checks the submitted username/password
// the same way normal login does, and additionally requires that flag to be true.
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserRepository userRepository;
    private final SponsorshipRequestRepository requestRepository;

    public AdminController(UserRepository userRepository, SponsorshipRequestRepository requestRepository) {
        this.userRepository = userRepository;
        this.requestRepository = requestRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> adminLogin(@Valid @RequestBody AuthRequest request) {
        Optional<User> userOpt = userRepository.findByUsername(request.getUsername());

        boolean valid = userOpt.isPresent()
                && userOpt.get().getPassword().equals(request.getPassword())
                && userOpt.get().isAdmin();

        if (!valid) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new MessageResponse("Invalid credentials, or this account isn't an admin."));
        }

        Map<String, Object> payload = new HashMap<>();
        payload.put("users", userRepository.findAll());
        payload.put("requests", requestRepository.findAll());
        return ResponseEntity.ok(payload);
    }
}
