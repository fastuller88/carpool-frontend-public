# Build and deployment automation

The frontend connects source changes to a server-side Webpack build and publication of the resulting static application in an Nginx directory. This complements the product implementation with the operational work of configuring automated delivery.

## Reading this historical configuration

This document describes the automation preserved in the repository. GitHub Actions is disabled in this public publication copy; the workflow remains available as implementation evidence. No deployment was executed to prepare this documentation.

The workflow automates delivery on a preconfigured self-hosted runner. It does not provision the host. The repository does not establish the original server topology or supply a complete infrastructure-as-code definition. The diagrams show command flow and responsibilities, rather than a verified inventory of running infrastructure.

## Pipeline overview

```mermaid
flowchart LR
    Push["Push to main"] --> Actions["GitHub Actions"]
    Actions --> Runner["Self-hosted runner"]
    Runner --> Checkout["Checkout source"]
    Checkout --> Node["Set up Node.js 8.17.0 and npm cache"]
    Node --> Install["npm install"]
    Install --> Build["Webpack production build"]
    Build --> Files["dist: compiled application"]
    Files --> Target["Replace /usr/share/nginx/dist"]
    Target -.-> Nginx["Nginx configured outside the workflow"]
```

The workflow uses the runner's local filesystem. It contains no SSH or remote-copy step. The target path indicates the intended Nginx publication directory; the web-server configuration itself is not defined by the workflow.

## Steps and source evidence

| Stage | Preserved behavior | Source |
| --- | --- | --- |
| Trigger and execution | A push to `main` starts the `build` job on `self-hosted`. | [GitHub Actions workflow](../.github/workflows/node.js.yml) |
| Checkout | `actions/checkout@v3` obtains the repository. | [Workflow](../.github/workflows/node.js.yml) |
| Toolchain | `actions/setup-node@v3` selects Node.js `8.17.0` and enables npm caching. | [Workflow](../.github/workflows/node.js.yml) |
| Dependencies | `npm install` installs project dependencies before the deployment script. | [Workflow](../.github/workflows/node.js.yml) |
| Compilation | `build:prod` removes local `dist` and invokes `node build/build.js`; Webpack builds the production application. | [npm scripts](../package.json), [build entry point](../build/build.js), [production configuration](../build/webpack.prod.conf.js) |
| Publication | After a successful build, the script removes `/usr/share/nginx/dist` and moves the new `dist` directory into `/usr/share/nginx/`. | [npm scripts](../package.json) |

The commands in `build:prod` are joined with `&&`, so a failed command stops the remaining chain. The build entry point exits with an error when Webpack reports compilation errors.

## Publication sequence

```mermaid
sequenceDiagram
    participant G as GitHub Actions
    participant R as Self-hosted runner
    participant B as Webpack build
    participant F as Host filesystem
    G->>R: Dispatch job after push to main
    R->>R: Checkout, configure Node.js, install dependencies
    R->>B: Run build:prod and generate dist
    alt Compilation succeeds
        B-->>R: Build completes
        R->>F: Remove existing Nginx dist directory
        R->>F: Move new dist into Nginx directory
    else Compilation fails
        B-->>R: Nonzero exit
        R-->>G: Job fails before publication commands
    end
```

## Host and application configuration

The existing script expects a runner with access to the Nginx directory and permission to execute its `sudo` filesystem operations. Nginx installation, virtual-host settings, TLS, DNS, and runner registration are external setup responsibilities. The script does not configure or reload Nginx.

[Build configuration](../config/index.js) defines the output directory and asset paths. Application integration settings are part of the frontend source, including [client configuration](../src/app.config.js). See [isolated environment configuration](configuration.md) for the sanitized placeholders and how client-visible settings differ from private backend credentials. The existing client does not gain an arbitrary `.env` loader from this deployment process.

## Scope of the automation

This is historical build and deployment automation. The workflow does not invoke automated tests or the separate `lint` script, and does not include a health check or rollback stage. Its introductory template comment mentions tests, but the executable steps above are the source of truth. The saved toolchain versions describe the implementation, rather than a current compatibility recommendation.

The deployment script changes host files; it is documented here for understanding, not as a command to run on an unprepared workstation. Runtime validation and modernization remain separate work.

## Related documentation

- [Frontend overview](../README.md)
- [Component architecture](component-architecture.md)
- [Backend deployment automation](https://github.com/fastuller88/carpool-backend-public/blob/main/docs/deployment.md)
