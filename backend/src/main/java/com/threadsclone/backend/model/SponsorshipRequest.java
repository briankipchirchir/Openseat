package com.threadsclone.backend.model;

import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "sponsorship_request")
public class SponsorshipRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String username;

    @Column(nullable = false)
    private String eventName;

    @Column(nullable = false)
    private String venue;

    @Column(nullable = false)
    private String country;

    @Column(nullable = false)
    private String eventDate; // kept as plain string (yyyy-MM-dd) to match the <input type="date"> value

    @Column(nullable = false, length = 1000)
    private String reason;

    @Column(nullable = false)
    private String status = "pending";

    @Column(nullable = false)
    private Instant createdAt = Instant.now();

    public SponsorshipRequest() {}

    public SponsorshipRequest(String username, String eventName, String venue, String country, String eventDate, String reason) {
        this.username = username;
        this.eventName = eventName;
        this.venue = venue;
        this.country = country;
        this.eventDate = eventDate;
        this.reason = reason;
    }

    public Long getId() { return id; }
    public String getUsername() { return username; }
    public String getEventName() { return eventName; }
    public String getVenue() { return venue; }
    public String getCountry() { return country; }
    public String getEventDate() { return eventDate; }
    public String getReason() { return reason; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Instant getCreatedAt() { return createdAt; }
}
