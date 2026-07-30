# Known Issues

- The current build environment cannot resolve GitHub or npm hosts, so dependencies and validation commands may be blocked.
- Authentication is not implemented; the dashboard is not protected.
- The mobile menu button is visual only in this foundation milestone.
- Database, storage, processing, AI, billing, and project CRUD are intentionally deferred.

- Dependency installation was attempted but the available package registry returned 404 for standard packages, so typecheck, lint, tests, and production build remain unverified in this environment.
