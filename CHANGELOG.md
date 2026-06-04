# CHANGELOG

## Refactorings
- **MVC Restructure**: Moved flat `routes.js` into separated `controllers`, `services`, `middlewares`, `routes`, and `validators` folders. This improves code organization and testability.
- **`var` to `const`/`let`**: Replaced globally-scoped `var` with stricter `const` and `let` for predictable scopes.
- **Rewrote Promises to async/await**: Flattened callback hell into more readable and deterministic async/await functions.
- **Input Validation**: Replaced dangerous `req.body` spread with `joi` validation schemas to prevent mass assignment and NoSQL injection.
- **Security Updates**: Replaced insecure `md5` hashing with `bcrypt` (12 rounds) and extracted the inline JWT check into `auth.middleware.js`.
- **Centralized Error Handling**: Replaced individual `try/catch` handlers scattering throughout routes with a global `error.middleware.js` and custom `AppError` classes.
- **Fixed N+1 Queries**: Replaced DB calls inside a loop (`User.findById` per shipment) with a single `.populate('userId')` to fix catastrophic performance degradation.
- **JSDoc Documentation**: Added standard annotations to services, controllers, middlewares, and utils to improve IDE intellisense.
