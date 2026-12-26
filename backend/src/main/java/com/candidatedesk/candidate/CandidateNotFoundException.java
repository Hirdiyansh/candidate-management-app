package com.candidatedesk.candidate;

public class CandidateNotFoundException extends RuntimeException {
    public CandidateNotFoundException(long id) { super("Candidate " + id + " was not found"); }
}
