package com.candidatedesk.candidate;

import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Locale;

@Service
public class CandidateService {
    private final CandidateRepository repository;
    public CandidateService(CandidateRepository repository) { this.repository = repository; }

    @Transactional(readOnly = true)
    public Page<Candidate> search(String q, CandidateStatus status, String location, Integer minExperience,
                                  Integer maxExperience, int page, int size, String sort) {
        if (minExperience != null && maxExperience != null && minExperience > maxExperience)
            throw new InvalidFilterException("minExperience must be less than or equal to maxExperience");
        int safePage = Math.max(page, 0), safeSize = Math.min(Math.max(size, 1), 100);
        Sort ordering = "name".equalsIgnoreCase(sort) ? Sort.by("fullName").ascending() : Sort.by("createdAt").descending();
        Specification<Candidate> spec = (root, query, cb) -> cb.conjunction();
        if (q != null && !q.isBlank()) {
            String term = "%" + q.trim().toLowerCase(Locale.ROOT) + "%";
            spec = spec.and((root, query, cb) -> cb.or(
                cb.like(cb.lower(root.get("fullName")), term), cb.like(cb.lower(root.get("email")), term),
                cb.like(cb.lower(root.get("position")), term), cb.like(cb.lower(root.get("skills")), term)));
        }
        if (status != null) spec = spec.and((root, query, cb) -> cb.equal(root.get("status"), status));
        if (location != null && !location.isBlank()) spec = spec.and((root, query, cb) ->
            cb.like(cb.lower(root.get("location")), "%" + location.trim().toLowerCase(Locale.ROOT) + "%"));
        if (minExperience != null) spec = spec.and((root, query, cb) -> cb.ge(root.get("experienceYears"), minExperience));
        if (maxExperience != null) spec = spec.and((root, query, cb) -> cb.le(root.get("experienceYears"), maxExperience));
        return repository.findAll(spec, PageRequest.of(safePage, safeSize, ordering));
    }
    @Transactional(readOnly = true)
    public Candidate get(long id) { return repository.findById(id).orElseThrow(() -> new CandidateNotFoundException(id)); }
    @Transactional
    public Candidate create(CandidateRequest request) { return repository.save(new Candidate(request)); }
    @Transactional
    public Candidate update(long id, CandidateRequest request) { Candidate c = get(id); c.updateFrom(request); return repository.save(c); }
    @Transactional
    public void delete(long id) { repository.delete(get(id)); }
}
