CREATE TABLE candidates (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(254) NOT NULL,
    phone VARCHAR(40),
    current_company VARCHAR(120),
    position VARCHAR(120) NOT NULL,
    location VARCHAR(120),
    experience_years INTEGER NOT NULL,
    skills VARCHAR(500),
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uk_candidates_email UNIQUE (email),
    CONSTRAINT ck_candidates_experience CHECK (experience_years BETWEEN 0 AND 60),
    CONSTRAINT ck_candidates_status CHECK (status IN ('NEW', 'SCREENING', 'INTERVIEW', 'OFFER', 'HIRED', 'REJECTED'))
);
CREATE INDEX idx_candidates_status ON candidates(status);
CREATE INDEX idx_candidates_location ON candidates(location);
CREATE INDEX idx_candidates_created_at ON candidates(created_at DESC);
