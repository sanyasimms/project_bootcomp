# Codebase Audit

## Summary
- Total smells found: 10
- Critical: 5 | High: 3 | Medium: 2

## Issues

| File | Issue | Severity | Explanation |
|------|-------|----------|-------------|
| src/routes.js | MD5 password hashing | CRITICAL | Not a password algorithm; instantly crackable. |
| src/routes.js | NoSQL Injection (Registration) | CRITICAL | Spread operator enables NoSQL injection. Validate and pick fields explicitly. |
| src/routes.js | MD5 password comparison | CRITICAL | Comparing MD5 hashes is insecure. Use bcrypt.compare instead. |
| src/routes.js | NoSQL Injection (Login) | CRITICAL | Direct object from req.body opens to NoSQL injection. |
| src/routes.js | Repeated inline auth checks | MEDIUM | Repeated inline auth checks throughout. Extract into reusable middleware. |
| src/routes.js | N+1 query problem | HIGH | Database calls inside loop cause severe performance degradation. |
| src/routes.js | Mass assignment vulnerability | HIGH | Spreading req.body without validation can allow mass assignment attacks. |
| src/routes.js | Missing Delete Authorization | CRITICAL | Missing authorization check before deleting. Any user can delete any shipment. |
| src/routes.js | Magic string comparison | MEDIUM | Magic strings for statuses are brittle. Use enums or constants. |
| src/routes.js | Unhandled Promise Rejection | HIGH | Unhandled promise rejection. Missing .catch block for findById. |
