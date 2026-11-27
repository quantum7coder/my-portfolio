# Engineering & Production Coding Standards

Follow these three-tier engineering standards when writing, refactoring, or reviewing code.

## 1. Core Code Hygiene
- **Meaningful Naming:** Use descriptive variable, function, and class names that reveal intent without extra comments.
- **No Magic Numbers/Strings:** Extract numeric and string literals into named constants, enums, or config.
- **Short Single-Purpose Functions:** Keep functions concise and focused on one responsibility for readability and testability.
- **DRY & KISS:** Eliminate duplication via shared helpers/modules; favor simple, straightforward solutions over unnecessary complexity.
- **Meaningful Comments:** Omit comments for self-explanatory code; document *why* non-obvious decisions exist.
- **Style & Safety:** Follow language/project style guides; verify loop termination, array bounds, and zero divisors.
- **Version Control:** Track changes cleanly in Git.

## 2. Architecture, Defensive Design & Testing
- **SOLID:** Enforce Single Responsibility (SRP), Open/Closed (OCP), Liskov Substitution (LSP), Interface Segregation (ISP), and Dependency Inversion (DIP).
- **YAGNI & Separation of Concerns:** Build only what is currently required; separate UI, business logic, and data layers.
- **Fail Fast & Shallow Nesting:** Validate parameters/states immediately at function entry; extract deeply nested conditionals into named helpers.
- **Continuous Refactoring & Validation:** Improve internal structure without changing external behavior; validate external inputs/parameters and clean up resources properly.
- **Unit Testing / TDD:** Cover expected behavior, invalid inputs, and error paths with automated tests.
- **Peer Code Review:** Keep reviews under 200–400 LOC (300–500 LOC/hr, 60–90 min max) with author annotations.

## 3. Production Security, Observability & Tech Debt
- **Twelve-Factor App:** Single codebase in Git, explicit dependencies, env-based config, stateless processes, and dev/prod parity.
- **Observability:** Use structured logging (JSON with contextual IDs), metrics, and tracing; never log secrets or sensitive data.
- **Injection Prevention:** Use parameterized queries, prepared statements, and allowlist validation.
- **API & Transport Security:** Protect APIs with token auth (OAuth/JWT), rate limiting, and standard HTTP status codes; enforce HTTPS/TLS and security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`).
- **Build & Container Security:** Use minimal trusted base images, run static security scans in CI/CD, and patch dependencies regularly.
- **Technical Debt:** Maintain a strict Definition of Done, track deliberate vs. accidental debt, and allocate refactoring time in sprints.
