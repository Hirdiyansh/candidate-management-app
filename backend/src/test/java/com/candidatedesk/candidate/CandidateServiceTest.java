package com.candidatedesk.candidate;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CandidateServiceTest {
    @Mock CandidateRepository repository;
    @InjectMocks CandidateService service;

    private CandidateRequest request(String email) {
        return new CandidateRequest("  Aisha Patel ", email, null, "Northwind", "Engineer", "Pune", 4,
            "Java, Spring", CandidateStatus.NEW);
    }

    @Test void createTrimsNameAndNormalizesEmail() {
        when(repository.save(any(Candidate.class))).thenAnswer(invocation -> invocation.getArgument(0));
        Candidate created = service.create(request(" AISHA@EXAMPLE.COM "));
        assertEquals("Aisha Patel", created.getFullName());
        assertEquals("aisha@example.com", created.getEmail());
        verify(repository).save(any(Candidate.class));
    }

    @Test void missingCandidateRaisesNotFound() {
        when(repository.findById(42L)).thenReturn(Optional.empty());
        assertThrows(CandidateNotFoundException.class, () -> service.get(42L));
    }

    @Test void invertedExperienceRangeIsRejectedBeforeQuery() {
        assertThrows(InvalidFilterException.class,
            () -> service.search(null, null, null, 8, 2, 0, 10, "created"));
        verifyNoInteractions(repository);
    }
}
