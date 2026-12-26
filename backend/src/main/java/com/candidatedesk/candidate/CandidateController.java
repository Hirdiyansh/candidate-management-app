package com.candidatedesk.candidate;

import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/candidates")
public class CandidateController {
    private final CandidateService service;
    public CandidateController(CandidateService service) { this.service = service; }

    @GetMapping public Page<Candidate> list(@RequestParam(required = false) String q,
        @RequestParam(required = false) CandidateStatus status, @RequestParam(required = false) String location,
        @RequestParam(required = false) Integer minExperience, @RequestParam(required = false) Integer maxExperience,
        @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "10") int size,
        @RequestParam(defaultValue = "created") String sort) {
        return service.search(q, status, location, minExperience, maxExperience, page, size, sort);
    }
    @GetMapping("/{id}") public Candidate get(@PathVariable long id) { return service.get(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Candidate create(@Valid @RequestBody CandidateRequest request) { return service.create(request); }
    @PutMapping("/{id}") public Candidate update(@PathVariable long id, @Valid @RequestBody CandidateRequest request) {
        return service.update(id, request);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable long id) { service.delete(id); }
}
