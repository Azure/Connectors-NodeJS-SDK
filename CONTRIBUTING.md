# Contributing to Azure Connectors TypeScript SDK

This project welcomes contributions and suggestions. Most contributions require you to agree to a Contributor License Agreement (CLA) declaring that you have the right to, and actually do, grant us the rights to use your contribution. For details, visit <https://cla.opensource.microsoft.com>.

When you submit a pull request, a CLA bot will automatically determine whether you need to provide a CLA and decorate the PR appropriately (e.g., status check, comment). Simply follow the instructions provided by the bot. You will only need to do this once across all repos using our CLA.

This project has adopted the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/). For more information see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/) or contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any additional questions or comments.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18 (see `engines` in `package.json`)
- [npm](https://www.npmjs.com/) (bundled with Node.js)
- [Git](https://git-scm.com/downloads)

### Building

```bash
npm install
npm run build
```

The SDK build and type checks call the TypeScript 7 compiler in
`@typescript/native` directly because the TypeScript 6 dependency can also
provide a `tsc` executable. Jest, ESLint, TypeDoc, and scripts that import
`typescript` use the TypeScript 6 compatibility package for its compiler API.

### Running Tests

```bash
npm test
```

### Building Documentation

Run `npm run docs:build` to generate and validate the API reference, and
`npm run docs:test` to test the public API coverage checker. See
[building and publishing SDK documentation](docs/publishing.md) for the
one-time GitHub Pages setup and ongoing workflow.

## How to Contribute

1. Fork the repository
2. Create a topic branch from `main` (`git checkout -b feature/my-change`)
3. Make your changes
4. Run tests to ensure nothing is broken (`npm test`)
5. Commit your changes (`git commit -m "Add my change"`)
6. Push to your fork (`git push origin feature/my-change`)
7. Open a pull request against `main`

### Pull Request Guidelines

- Keep PRs focused on a single change
- Include tests for new functionality
- Update documentation if behavior changes
- Follow the existing code style (see [copilot-instructions.md](.github/copilot-instructions.md) for conventions)

### Reporting Issues

- Use [GitHub Issues](https://github.com/Azure/Connectors-NodeJS-SDK/issues) to report bugs or request features
- Search existing issues before creating a new one
- Use the provided issue templates when available

## Code Style

This project follows the coding conventions documented in [.github/copilot-instructions.md](.github/copilot-instructions.md). Key points:

- Use `async`/`await` for all asynchronous operations — never `.then()` chains
- Use `const` by default, `let` when reassignment is needed — never `var`
- Use strict equality (`===`) — never loose equality (`==`)
- Use descriptive names for all identifiers, including lambda parameters
- Use explicit access modifiers on all class members

### Automated Enforcement

Coding standards are enforced automatically in CI — PRs that violate them will not pass:

- **`npm run typecheck`** (lint job) — TypeScript strict mode type checking across source and samples
- **`npm test`** (test job) — all unit tests must pass on Node.js 20 and 22 across Ubuntu and Windows
- **Markdown linting** (lint job) — `markdownlint-cli2` checks all `.md` files

Run `npm run typecheck` locally before pushing to catch type errors early.

## Generated Code

Files under `src/generated/` are produced by an internal Microsoft code generator that is not publicly accessible at this time. **Do not submit pull requests that directly modify generated files** — changes will be overwritten the next time the code is regenerated.

If you find a bug or want to suggest an improvement in the generated code:

1. Open a [GitHub Issue](https://github.com/Azure/Connectors-NodeJS-SDK/issues) describing the problem in detail
2. Include the affected file(s) and the current (incorrect) generated output
3. You are welcome to include a code suggestion showing the desired output — this helps the team understand the fix
4. A Microsoft contributor will work your suggestion back into the internal code generator so the fix applies to all generated connectors

## Publishing an npm Release

[azure-pipelines/release.yml](azure-pipelines/release.yml) is a manually queued,
ESRP-based npm publishing pipeline adapted from the
[Durable JS release pipeline](https://github.com/Azure/azure-functions-durable-js/blob/v3.x/azure-pipelines/release.yml).
It publishes an existing official-build artifact; it does not build, change
versions, create branches or tags, create GitHub releases, or upload partner drops.
The existing [library-release.yml](azure-pipelines/library-release.yml) workflow
remains separate and unchanged.

### One-time Setup

1. Register [official-build.yml](azure-pipelines/official-build.yml) in Azure
   DevOps as `connectors-nodejs-sdk.official`, matching the release pipeline's
   `source`. If it is already registered, rename it to this name or update
   `source` to match its existing name. Pipeline names are assigned in Azure
   DevOps, not by the YAML `name` property (which controls run numbers).
   Confirm its project (`internal` by default) and branch (`main` by default).
2. Register the new YAML pipeline in Azure DevOps and authorize access to the
   source pipeline, 1ES templates, agent pool, and ESRP service connection.
   The source build must produce the `drop` artifact containing exactly one
   `@azure/connectors` npm tarball at its root. Additional build metadata files
   and directories are ignored; only the validated tarball is copied to the
   dedicated ESRP publishing folder.
3. Before a real release, configure these pipeline variables with the
   Connectors team's ESRP onboarding values. Do not copy Durable's identities
   or publisher configuration.

   | Variable | Value |
   |----------|-------|
   | `EsrpServiceConnection` | ESRP service connection name |
   | `EsrpKeyVaultName` | Key Vault containing the signing certificate |
   | `EsrpSigningCertificateName` | Signing certificate name |
   | `EsrpClientId` | Onboarded ESRP client/application ID |
   | `EsrpPublisher` | Onboarded npm publisher name |
   | `EsrpTenantId` | ESRP domain tenant ID |

### Dry Run and Publishing

1. Queue a successful official build with the intended `IsPrerelease` value.
   With `IsPrerelease: false`, the official build preserves the exact source
   `package.json` version, including suffixes such as `-preview`. For example,
   version `0.3.1-preview` produces `azure-connectors-0.3.1-preview.tgz`.
   With `IsPrerelease: true` (the default), it continues to derive a dated
   version such as `0.3.1-prerelease.YYYYMMDD` from the source base version.
2. Queue the release pipeline and explicitly select that build under
   **Resources**. Leave `dryRun: true` (the default) for the first run.
   Both modes check the artifact's identity and run
   `npm publish --dry-run --ignore-scripts` against the tarball. Lifecycle scripts
   are disabled; no npm credentials or ESRP variables are needed for dry runs.
   The validation-only `--tag dry-run` option supports prerelease versions on
   newer npm releases; it does not create a tag or configure ESRP distribution.
3. Inspect the dry-run logs for the package name, version, and contents.
   The approval gate and ESRP task are excluded from dry runs at template
   expansion time.
4. To publish, queue again with the **same reviewed source build** selected and
   `dryRun: false`. Before artifact validation and ESRP submission, the pipeline
   pauses for approval by David Burg, Rama Krishna Rayudu, or a member of
   Varad Meru's Team, using their configured `[TEAM FOUNDATION]` identities.
   Approvers are notified, cannot approve their own runs, and must approve
   within 24 hours; rejection or timeout prevents the release job from running.
   Review the selected build, commit, package version, and prior dry-run results.
   Confirm these identities resolve in Azure DevOps during pipeline setup.
5. After approval, the production release job validates the artifact and submits
   it to ESRP for distribution, waiting for completion. ESRP notifications and
   approval links still go to the queuing user's `Build.RequestedForEmail`;
   this is separate from the preceding Azure DevOps approval gate.

Dry runs do not test ESRP authorization or onboarding. Validate those in Azure
DevOps before publishing. The pipeline has no automatic CI, PR, or
pipeline-completion triggers.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
