package com.threadsclone.backend.repository;

import com.threadsclone.backend.model.SponsorshipRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SponsorshipRequestRepository extends JpaRepository<SponsorshipRequest, Long> {
    List<SponsorshipRequest> findByUsernameOrderByCreatedAtDesc(String username);
}
