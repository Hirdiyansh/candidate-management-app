package com.candidatedesk.candidate;

import jakarta.validation.constraints.*;

public record CandidateRequest(
    @NotBlank @Size(max = 120) String fullName,
    @NotBlank @Email @Size(max = 254) String email,
    @Size(max = 40) String phone,
    @Size(max = 120) String currentCompany,
    @NotBlank @Size(max = 120) String position,
    @Size(max = 120) String location,
    @Min(0) @Max(60) int experienceYears,
    @Size(max = 500) String skills,
    @NotNull CandidateStatus status
) {}
