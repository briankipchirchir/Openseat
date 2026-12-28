package com.threadsclone.backend.controller;

import com.threadsclone.backend.dto.MessageResponse;
import com.threadsclone.backend.dto.SponsorshipRequestDto;
import com.threadsclone.backend.model.SponsorshipRequest;
import com.threadsclone.backend.repository.SponsorshipRequestRepository;
import com.threadsclone.backend.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
public class SponsorshipRequestController {

    private final SponsorshipRequestRepository requestRepository;
    private final UserRepository userRepository;

    public SponsorshipRequestController(SponsorshipRequestRepository requestRepository, UserRepository userRepository) {
        this.requestRepository = requestRepository;
        this.userRepository = userRepository;
    }

    @PostMapping
    public ResponseEntity<MessageResponse> create(@Valid @RequestBody SponsorshipRequestDto dto) {
        if (!userRepository.existsByUsername(dto.getUsername())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new MessageResponse("Log in before sending a request."));
        }

        SponsorshipRequest request = new SponsorshipRequest(
                dto.getUsername(), dto.getEventName(), dto.getVenue(),
                dto.getCountry(), dto.getEventDate(), dto.getReason()
        );
        requestRepository.save(request);
        return ResponseEntity.ok(new MessageResponse("Request received."));
    }

    // Simple listing for now (e.g. to check requests via /api/requests while there's no admin UI yet).
    @GetMapping
    public List<SponsorshipRequest> listAll() {
        return requestRepository.findAll();
    }

    @GetMapping("/mine/{username}")
    public List<SponsorshipRequest> listMine(@PathVariable String username) {
        return requestRepository.findByUsernameOrderByCreatedAtDesc(username);
    }
}
