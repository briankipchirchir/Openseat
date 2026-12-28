package com.threadsclone.backend.dto;

import jakarta.validation.constraints.NotBlank;

public class SponsorshipRequestDto {

    @NotBlank
    private String username;

    @NotBlank
    private String eventName;

    @NotBlank
    private String venue;

    @NotBlank
    private String country;

    @NotBlank
    private String eventDate;

    @NotBlank
    private String reason;

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getEventName() { return eventName; }
    public void setEventName(String eventName) { this.eventName = eventName; }
    public String getVenue() { return venue; }
    public void setVenue(String venue) { this.venue = venue; }
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
    public String getEventDate() { return eventDate; }
    public void setEventDate(String eventDate) { this.eventDate = eventDate; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
}
