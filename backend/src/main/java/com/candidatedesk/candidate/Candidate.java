package com.candidatedesk.candidate;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "candidates", uniqueConstraints = @UniqueConstraint(name = "uk_candidates_email", columnNames = "email"))
public class Candidate {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "full_name", nullable = false, length = 120) private String fullName;
    @Column(nullable = false, length = 254) private String email;
    @Column(length = 40) private String phone;
    @Column(name = "current_company", length = 120) private String currentCompany;
    @Column(nullable = false, length = 120) private String position;
    @Column(length = 120) private String location;
    @Column(name = "experience_years", nullable = false) private int experienceYears;
    @Column(length = 500) private String skills;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private CandidateStatus status;
    @Column(name = "created_at", nullable = false, updatable = false) private Instant createdAt;
    @Column(name = "updated_at", nullable = false) private Instant updatedAt;

    protected Candidate() {}
    public Candidate(CandidateRequest request) { updateFrom(request); }
    public void updateFrom(CandidateRequest request) {
        fullName = request.fullName().trim();
        email = request.email().trim().toLowerCase(java.util.Locale.ROOT);
        phone = clean(request.phone()); currentCompany = clean(request.currentCompany());
        position = request.position().trim(); location = clean(request.location());
        experienceYears = request.experienceYears(); skills = clean(request.skills()); status = request.status();
    }
    private static String clean(String value) { return value == null || value.isBlank() ? null : value.trim(); }
    @PrePersist void onCreate() { createdAt = Instant.now(); updatedAt = createdAt; }
    @PreUpdate void onUpdate() { updatedAt = Instant.now(); }
    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getCurrentCompany() { return currentCompany; }
    public String getPosition() { return position; }
    public String getLocation() { return location; }
    public int getExperienceYears() { return experienceYears; }
    public String getSkills() { return skills; }
    public CandidateStatus getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}
