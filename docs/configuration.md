# Client configuration for an isolated environment

The publication copy retains the historical client configuration, with original provider keys and technical-token literals replaced by explicit `EXAMPLE_CREDENTIAL_*_NOT_VALID` values. These examples do not grant access to services.

Client configuration is visible in the browser bundle. A build-time variable is not a way to protect a privileged server credential. Configure only restricted public client keys where a provider supports them; privileged operations need a separate server-side design in the later modernization.

No new `.env` loader was introduced into the original Webpack client. Do not assume creating an arbitrary environment file changes `src/app.config.js`. Use an isolated API and synthetic data when preparing a demonstration.

This credential cleanup does not change trip, booking, capacity, or chat logic and does not establish that the historical application runs on a current toolchain.
