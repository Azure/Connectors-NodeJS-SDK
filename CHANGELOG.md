# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Add 1,402 generated TypeScript connector clients, models, and trigger operations from the verified offline input scope of [.NET catalog PR #322](https://github.com/Azure/Connectors-NET-SDK/pull/322). Existing clients and public symbols remain available. This snapshot replay is not independent live-service validation; see `catalog-addition.manifest.json` for per-client hashes and excluded inputs.

## [1.0.0] - 2026-11-16

### Breaking Changes

- Canonical client, trigger and extension-module prefixes replace lowercase-ID-derived spellings for existing clients. Examples include `DataFlowsSmsClient`, `OneDriveClient`, `OneNoteClient`, `DocuWareClient`, `UniversalPrintClient`, and `VisualStudioTeamServicesClient` with matching `*Extensions` module names. Update imports and trigger references; connector API IDs and wire fields stay unchanged. The constant is `ConnectorNames.DataFlowsSms`. See the [complete migration map](docs/naming-migration.md) for renamed module paths, public model/trigger symbols, seven constant keys and instance methods, including the Teams `AiInsightResponse`/`AiInsightCollectionResponse` → `AIInsightResponse`/`AIInsightCollectionResponse` type-only migration.
- Binary-root request aliases now use `Blob` instead of `string`. Pass file bytes in a `Blob`; requests use its media type, or `application/octet-stream` when no type is supplied. JSON and multipart requests retain their existing transport paths.

- PdfCo response interfaces use `PdfUnsearchableResponse`, `PdfFromXlsXlsxResponse`,
  and `XlsToCsvResponse`/`XlsToHtmlResponse`/`XlsToJsonResponse`/
  `XlsToTxtResponse`/`XlsToXmlResponse` instead of the corresponding
  `PDFUnSearchableResponse`, `PDFFromXLSXLSXResponse`, and `XLSto*Response`
  names. Further PDF.co public type/method names use canonical casing (see the
  migration map); routes, raw operation IDs and wire fields do not change as
  part of the naming migration.
- Plivo uses `sendSms`, `Sms`, and `SendSmsResponse` instead of `sendSMS`, `SMS`,
  and `SendSMSResponse`. Routes, operation IDs, JSON fields, HTTP methods, and
  response values remain unchanged.
- ClickSend retains its typed `sendVoice`, `sendFax`, `sendLetter`, and
  `sendPostcard` actions and their service-defined request/response models.
  The refreshed client also adds `sendSmsCampaign` and its typed models.
- Jira `listFilters` and `listProjects` now follow the live `nextPage` field;
  Insightly `listProjects` follows `nextLink`. Full iteration can issue additional
  requests and return more items than before. Page-by-page callers can stop after
  the initial page when that is the intended behavior.
- Generated optional query and header parameters now live in method-specific
  `<MethodName>Options` interfaces that extend `ConnectorOperationOptions`.
  Required service parameters remain explicit method arguments.
- Additional semantic list operations, including Teams channel/chat APIs, now
  return `ConnectorPagedAsyncIterableIterator<T>` even when the service returns
  a single page.
- Generated action names now consistently move supported action verbs such as
  `export`, `patch`, `register`, `replace`, `unregister`, and `validate` before
  resource nouns.
- Seismic Planner `CustomPropertyValues.localizations` now exposes
  `Record<string, CustomPropertyDataDisplay>` instead of `Record<string, unknown>`.
  Callers can access typed localization values directly, such as
  `localizations["en-US"].name` ([Azure/Connectors-NET-SDK#262](https://github.com/Azure/Connectors-NET-SDK/issues/262)).

### Added

- **General availability** - first stable release of `@azure/connectors`.

- Exposed `DataFlowsSmsClient.sendSmsGet` for the managed connector's
  `GET /sms/send` operation alongside the existing `sendSms` POST action.
- Exported `ConnectorPage<TItem, TPage>`; generated `.byPage()` arrays now
  expose non-enumerable `pageModel`, `rawResponse`, and `continuationToken`
  properties. Existing item iteration and array comparisons are unchanged.

- Added live-Swagger-generated DataFlows SMS, OneDrive Personal, ServiceNow, and Universal Print clients, with complete 103-client registries and mocked transport/export tests. OneDrive Personal and Universal Print are no longer blocked by the earlier `ApiNotFound` responses. Previously shipped connector API IDs remain registered (see Breaking Changes above and `docs/naming-migration.md` for renamed TypeScript client classes and `*Extensions` module paths).

- Added a TypeDoc API reference for SDK infrastructure and all generated
  connectors, with pull-request coverage validation and GitHub Pages deployment
  from `main`. See [documentation setup](docs/publishing.md).
- Added 24 generated TypeScript connector clients with mocked request, response,
  error, and export tests: Azure AD, Azure Automation, Azure Cosmos DB, Azure Data
  Factory, Azure DevOps (VSTS), Azure Digital Twins, Azure Event Hubs, Azure Key
  Vault, Azure Queues, Azure Tables, Azure VM, CloudConvert, Dataflows, Excel Online
  (Business), Microsoft Bookings, Microsoft Defender ATP, Office 365 Groups,
  OneNote, Outlook.com, Planner, Service Bus, Trello, Word Online (Business), and
  Yammer. At that time the generated registries contained 99 connectors, including
  retained Orderful. OneDrive Personal and Universal Print were blocked by
  live `ApiNotFound` responses ([#117](https://github.com/Azure/Connectors-NodeJS-SDK/issues/117)).
- Refreshed the 98 available clients using merged BPM source
  `21a5e28e029a1e58304b3c4d66302cbb528ed1fd`, with independently downloaded live
  definitions and run-scoped provenance. Orderful's original source and capture
  metadata remain unchanged. Added Digital Twins continuation tests covering
  empty initial pages, later-page items, and termination.
- Added consumer test coverage for scalar-union maps using a synthetic generator
  fixture for [#110](https://github.com/Azure/Connectors-NodeJS-SDK/issues/110).
  Refreshed 74 connector clients from two independent live downloads with the
  generator at `ae43130532c83c922aea4ad9d39bc44a86f71f5c`, including guards that
  preserve open dynamic-schema payloads such as SharePoint item inputs. The paired generator change must integrate before this SDK PR merges. Orderful remains unchanged because its live API is
  unavailable; all 75 connector registry entries remain. Run-scoped provenance
  distinguishes fresh captures from retained output. This refresh has no
  production scalar-union output changes.
- Added the default `azsdk-js-connectors/<version>` Azure SDK user-agent
  identifier. Custom `ConnectorClientOptions.userAgentOptions.userAgentPrefix`
  values are prepended without replacing the connector SDK identity.
- Added `ConnectorClientOptions.telemetryEnabled` to disable automatic SDK/platform
  identification without disabling other pipeline policies or stripping caller
  headers. Explicit values override the `AZURE_TELEMETRY_DISABLED` environment
  default; identification remains enabled when neither is configured.
- Added `ConnectorClientOptions.applicationId` for optional application identification
  ahead of the SDK identity. Values exceeding 24 characters or containing whitespace
  are rejected; the generic `userAgentOptions.userAgentPrefix` is not length-limited.
- Added the generated Zoho ZeptoMail client with five public mail-agent, send-mail, template-mail, and analytics actions. `SendTemplateMailInput.merge_key_detail` remains `Array<Record<string, unknown>>` so fixed string fields and arbitrary non-string merge values stay representable. The malformed Swagger type `ReplyToAddresss` is exposed as `ReplyToAddress` without changing the `reply_to` wire field.
- Added generated multipart/form-data actions for Cloudmersive Document
  Conversion and DocuWare, including typed `Blob`/string form inputs and the
  previously omitted DocuWare `deleteFile` action
  ([#79](https://github.com/Azure/Connectors-NodeJS-SDK/issues/79)).
- Added opt-in structured request, response, retry, and error diagnostics under
  the `azure:connectors` namespace using `@azure/logger`.
- Added the generated Microsoft Dataverse client with automatic async iteration
  over `@odata.nextLink` pages ([Azure/Connectors-NET-SDK#208](https://github.com/Azure/Connectors-NET-SDK/issues/208)).
- Added `@azure/core-auth` as a peer dependency and re-exported its
  `TokenCredential` interface from the package root.
- Added `@azure/core-rest-pipeline` as a direct dependency and optional
  `ConnectorClientOptions.httpClient` transport injection.
- Added `@azure/core-paging` and lazy item/page iteration for generated
  paginated list operations.
- Added `@azure/abort-controller` as a direct dependency and re-exported its
  `AbortSignalLike` interface from the package root.
- Generated 21 additional connector clients in `src/generated/` for the Phase 5,
  Phase 6, and Phase 7 rollout: Twitter, WordPress, Plivo, Rev.ai, Starmind,
  Tallyfy, Eventbrite, Formstack Forms, Typeform, Ticketmaster, Zoho Sign,
  Seismic Planner, Way We Do, Meeting Room Map, StarRez REST V1, Replicon,
  Etsy, Elfsquad Data, Impexium, Jedox OData Hub, and Orderful. Campfire,
  ClickSend SMS, Text Request, and Webex were already present from Phase 4.
- Added shared Jest coverage for Phase 5-7 client construction, authenticated
  actions, connector error details, registry entries, and Typeform trigger metadata.
- Added ESM and CJS TypeScript samples for all 21 net-new Phase 5-7 connectors,
  with generated `.mjs` and `.cjs` counterparts.
- Generated 22 additional connector clients in `src/generated/` (Phase 3 & 4
  connector rollout, mirroring the Python SDK's Phase 3 and Phase 4 sets):
  Azure Event Grid, Azure IoT Central, Cloudmersive Document Conversion, Fin &
  Ops Apps (Dynamics 365), PDF.co, Plumsail Documents, SQL Server, Zendesk,
  Pipedrive, DocuWare, and SigningHub (Phase 3); Campfire, ClickSend SMS,
  Freshservice, Infusionsoft, Insightly, Mailchimp, Monday, Projectplace,
  SendGrid, Text Request, and Webex (Phase 4).
- Added connector-specific Jest suites for the 22 new connectors under `tests/`,
  plus ESM/CJS TypeScript sample programs under `samples/esm/typescript/` and
  `samples/cjs/typescript/` with generated JavaScript (`.mjs`/`.cjs`) counterparts.
- Generated 9 additional connector clients in `src/generated/`: Box, Dropbox,
  Excel Online, FTP, Google Calendar, Google Drive, Google Tasks, Office 365
  Groups Mail, and RSS (Phase 2 connector rollout, mirroring the Python SDK's
  Phase 2 set).
- Added connector-specific Jest suites for the 9 new connectors:
  `tests/boxClient.test.ts`, `tests/dropboxClient.test.ts`,
  `tests/excelonlineClient.test.ts`, `tests/ftpClient.test.ts`,
  `tests/googlecalendarClient.test.ts`, `tests/googledriveClient.test.ts`,
  `tests/googletasksClient.test.ts`, `tests/office365groupsmailClient.test.ts`,
  and `tests/rssClient.test.ts`.
- Added ESM/CJS TypeScript sample programs for the 9 new connectors under
  `samples/esm/typescript/` and `samples/cjs/typescript/`.
- Added generated ESM/CJS JavaScript samples for the complete 30-connector
  catalog and a consistency test for the TypeScript-to-JavaScript transform.

### Changed

- Bumped the SDK package version to `0.4.0-preview` and synchronized diagnostic
  metadata and sample lockfile versions.
- Replaced `ConnectorHttpClient`'s raw `fetch` retry loop with the Azure Core
  REST pipeline for standard retries, bearer authentication, request IDs,
  tracing, logging, and transport composition. Retries apply only to safe HTTP
  methods by default; callers can explicitly enable retries for mutating
  connector operations with `retryUnsafeHttpMethods`.
- Added `ConnectorOperationOptions` to generated actions for cancellation and
  parent tracing context. Method-specific options extend this shared contract,
  and generated service headers are forwarded through the request pipeline.
- Updated generated registries and reproducibility metadata for all 74 connector
  clients. The Orderful input uses the checked-in AzureUX-BPM Swagger fixture
  because the retired connector is no longer returned by regional ARM catalogs.
- Updated generated connector registries (`connectorNames.ts`,
  `ManagedConnectors.ts`, `index.ts`) to include all 52 generated connectors.
  Captured 22 additional swagger snapshots and recorded their verified
  input/output hashes in `generation.manifest.json` (52 connectors total),
  generated from live `westus` managed connector metadata using AzureUX-BPM
  commit `732a35b8cce5` (`CodefulSdkGenerator` assembly `1.186.0.23`), and
  recorded the Zendesk `GetOnUpdatedItems` → `GetOnUpdatedItemsV2` trigger
  route-identity loss. Registry count is now 52.
- Updated generated connector registries (`connectorNames.ts`,
  `ManagedConnectors.ts`, `index.ts`) to include all 30 generated connectors.
- Regenerated the complete 30-connector TypeScript surface from live `westus`
  managed connector metadata using AzureUX-BPM commit `732a35b8cce5`
  (`CodefulSdkGenerator` assembly `1.186.0.23`). Updated all 30 persisted
  swagger snapshots and their verified input/output hashes in
  `generation.manifest.json`.
- Added SharePoint form operations and models, including `getTableFormAsync`,
  `submitDocGenFormAsync`, and their form metadata types.
- Added 35 Microsoft Teams actions for channel archiving, chat and team
  membership, sections, meeting and ad hoc call recordings/transcripts,
  tags, and Copilot meeting insights.
- Extended `tests/connectorNames.test.ts` and `tests/managedConnectors.test.ts`
  to cover the 9 new connectors (registry count now 30).
- Updated standalone sample package manifests to consume the repository SDK so
  unreleased Phase 2 connector exports resolve during local validation.

### Fixed

- The side-effecting `GET /sms/send` action never automatically retries, even
  with `retryUnsafeHttpMethods: true`; normal read-only GET operations still
  use their configured retry policy.

- Multipart file uploads escape embedded quotes in disposition parameters,
  preventing malformed MIME headers. Regressions cover ordinary, spaced,
  Unicode, percent-sign, and quoted filenames through generated clients,
  Azure Core policies, and native MIME parsing in both CJS and ESM builds.
- Required query parameters are always serialized, including empty strings,
  `false`, zero, and empty collections. Optional parameters retain their existing
  presence checks.
- SQL query `actualParameters` maps and Fin & Ops procedure `OutputParameters`
  now allow unknown dynamic values instead of requiring object values. Empty and
  mixed-value consumer tests cover both changed clients. The other 72 refreshed
  clients and all three shared registries match their prior output.
- Preserved root array aliases, numeric enum primitives, and inherited/inline
  `allOf` properties in generated TypeScript models
  ([#71](https://github.com/Azure/Connectors-NodeJS-SDK/issues/71)).
- Confirmed the regenerated Google Tasks client exposes `createTask` for the
  misspelled Swagger operation ID `CraeteTask`, while preserving its route and
  request payload ([#82](https://github.com/Azure/Connectors-NodeJS-SDK/issues/82)).
- Corrected generated pagination requests so continuation URLs use GET by
  default, honor explicit continuation operation methods, and never replay the
  first-page request body.
- Preserved singular resource names ending in `sis`; Rev.ai now exposes
  `getAnalysis` and `deleteAnalysis` instead of truncated method names.
- Aligned TypeScript compiler settings with Azure SDK guidance by using `tslib`
  helpers, synthetic default imports, target-derived libraries, and embedded
  source content in both ESM and CommonJS source maps.
- Changed `AbortSignalLike` imports in generated clients and
  `ConnectorHttpClient` to type-only imports so `verbatimModuleSyntax` does not
  preserve a runtime import for the interface.
- Redacted customer-controlled URL paths from SDK logs, classified retries,
  cancellations, HTTP failures, and transport exceptions at Azure SDK log
  levels, and exported the logger from the package root.
- Regenerated the 21 TypeScript connector clients under `src/generated/` against
  the AzureUX-BPM `CodefulSdkGenerator` fix for [issue #70](https://github.com/Azure/Connectors-NodeJS-SDK/issues/70)
  (`bpmCommit e5d44a0a0cd`, `assemblyVersion 1.186.0.10`). The previous
  generator picked the first version-family sibling it saw when two swagger
  definitions collapsed to the same version-stripped name (for example
  `ListChannels_ResponseV1` vs `ListChannels_ResponseV3`), so a deprecated
  sibling could silently override the current sibling used by the emitted
  client. The fixed generator skips a definition when it is both unreachable
  and would collide with a retained sibling's simplified name.

### Changed (BREAKING)

- Renamed `ConnectorException` to `ConnectorError`; the new built-in `Error`
  retains connector details and the complete originating pipeline request and
  response, including URL, query, headers, status, and body.
- Renamed generated TypeScript action methods to verb-noun camelCase without an
  `Async` suffix, such as `listSubscriptions`, `getSubscription`, and `sendMail`.
- List operations now return `ConnectorPagedAsyncIterableIterator<TItem>` for
  both paginated and single-page services. Pagination automatically follows
  SSRF-protected links; `.byPage()` accepts only `continuationToken`.
- Generated actions now accept `ConnectorOperationOptions` instead of a
  positional abort signal and create a public operation span that parents each
  Azure Core HTTP span.
- Curated the SharePoint copy collision to stable `copyFileLegacy` and
  `copyFile` method names; future uncurated generated-name collisions fail.
- `ConnectorClientOptions` now extends Azure Core `PipelineOptions`. Replace
  `maxRetryAttempts`, `initialRetryDelayMs`, and `useExponentialBackoff` with
  `retryOptions`; client-wide `timeoutMs` is removed in favor of request
  cancellation through `ConnectorOperationOptions.abortSignal`.
- Replaced the custom `TokenProvider` interface with Azure Core
  `TokenCredential`. Generated client, `ConnectorClientBase`, and
  `ConnectorHttpClient` constructors now accept `credential`; custom
  implementations must return an `AccessToken` from `getToken`. Existing
  managed identity and connection-string helpers now implement
  `TokenCredential` and preserve token expiration metadata.
- `GoogledriveExtensions.createFileAsync` now accepts `folderId` instead of
  `folderPath` and calls the current `/datasets/default/v2/files` route.
- `JiraExtensions.listIssuesAsync` adds `nextPageToken` before `abortSignal`.
- `Office365Extensions.forwardEmailAsync` adds the optional
  `extractSensitivityLabel` and `fetchSensitivityLabelMetadata` parameters
  before `abortSignal`.
- `SharepointonlineExtensions.createAgreementsSolutionDocumentAsync` removes
  the optional `table` and `view` parameters.
- Microsoft Teams tag and team-member actions now call the current `v1.0`
  routes instead of the previous beta routes. Six conversation actions add an
  optional `customizationModifiedTime` parameter before `abortSignal`.
- `SlackExtensions.ListChannelsResponse` — renamed field `channels` → `value`
  and added `@odata.nextLink` to match the current upstream shape
  (`ListChannels_ResponseV3`). Consumers reading `.channels` must switch to
  `.value`.
- `SlackExtensions.JoinChannelResponse` — replaced `already_in_channel` with
  `warning` to match the response returned by the retained join-channel
  operation.
- `SmtpExtensions.Attachment` — removed field `ContentTransferEncoding` to
  match the current upstream shape (`AttachmentV2`). Consumers setting this
  field on outgoing attachments must remove it; the connector infers transfer
  encoding.
- `Office365Extensions.AutomaticRepliesSettingClient` — renamed PascalCase
  fields to camelCase, replaced the `Scheduled*DateTimeOffset` string fields
  with `scheduledStartDateTime` / `scheduledEndDateTime` objects, and retained
  `externalAudience` and `status` as required fields.
- `Office365Extensions.Contact` and `ContactResponse` — renamed fields from
  PascalCase to camelCase and aligned required input fields with the retained
  contact operations (`givenName` and `homePhones` on `Contact`).
- `TodoExtensions.TodoList` — replaced the deprecated folder fields with the
  retained list shape, including `displayName`, `wellknownListName`, `isOwner`,
  and `isShared`.
- `TodoExtensions.ToDo` — replaced deprecated task fields such as `subject`
  with the retained task shape, including `title`, `createdDateTime`,
  `lastModifiedDateTime`, and `bodyLastModifiedDateTime`.
- The final generated diff changes nine connector files with 181 additions and
  186 deletions. Consumers of any changed generated model should rebuild to
  detect contract migrations at compile time.

## [0.3.0-preview] - 2026-07-13

### Added

- Generated 9 additional connector clients in `src/generated/`: DocuSign,
  GitHub, Jira, Microsoft Forms, Power BI, Salesforce, Shifts for Microsoft
  Teams, Slack, and Microsoft To Do Business.
- Added detailed connector-specific Jest suites for all 9 new connectors:
  `tests/docusignClient.test.ts`, `tests/githubClient.test.ts`,
  `tests/jiraClient.test.ts`, `tests/microsoftformsClient.test.ts`,
  `tests/powerbiClient.test.ts`, `tests/salesforceClient.test.ts`,
  `tests/shiftsClient.test.ts`, `tests/slackClient.test.ts`, and
  `tests/todoClient.test.ts`.
- Added ESM/CJS TypeScript sample programs for all 9 new connectors under
  `samples/esm/typescript/` and `samples/cjs/typescript/`.

### Changed

- Updated generated connector registries (`connectorNames.ts`,
  `ManagedConnectors.ts`, `index.ts`) to include all 21 generated connectors.
- Regenerated the 21-connector TypeScript DirectClient outputs in
  `src/generated/` using AzureUX-BPM `CodefulSdkGenerator`
  (`--directClient --language=typescript`).
- Replaced generated empty trigger marker interfaces with type aliases to pass
  `@typescript-eslint/no-empty-object-type`.
- Updated Teams TypeScript samples to use
  `getMessagesFromChannelAsync(...)` instead of the removed
  `onNewChannelMessageAsync(...)` helper.
- Corrected Teams definition type naming from `NewMeetingRespone` to
  `NewMeetingResponse` in generated output.
- Updated generator-side TypeScript definition type normalization so
  swagger typo corrections are applied consistently during generation.
- Validation baseline: full test suite passes (see PR validation evidence).

### Removed

- Trigger operations are no longer exposed as data-plane client methods on the
  generated clients (Office 365 Outlook, SharePoint, Microsoft Teams, OneDrive
  for Business, and Azure Blob Storage), matching the .NET SDK convention where a
  trigger is a configuration surface rather than a callable action. Migrate from
  the former `on*Async` / trigger `*Async` methods to the generated
  `*TriggerOperations` (operation IDs), `*TriggerParameters` (trigger configuration
  metadata), and `*TriggerPayload` (typed callback payload) exports for each
  connector.

## [0.2.0-preview] - 2026-05-21

### Changed (BREAKING)

- Renamed every `ConnectorNames` key to its display-name PascalCase form
  (string values unchanged): `Arm` → `AzureResourceManager`, `Azureblob` →
  `AzureBlobStorage`, `Azuremonitorlogs` → `AzureMonitorLogs`, `Kusto` →
  `AzureDataExplorer`, `Mq` → `MQ`, `Msgraphgroupsanduser` →
  `MSGraphGroupsAndUsers`, `Office365` → `Office365Outlook`,
  `Office365users` → `Office365Users`, `Onedriveforbusiness` →
  `OneDriveForBusiness`, `Sharepointonline` → `SharePoint`, `Smtp` →
  `SMTP`, `Teams` → `MicrosoftTeams`.
- Renamed exported generated types: `EmailV3` → `Email`, `AttachmentV2` →
  `Attachment` (Smtp); `ClientSendHtmlMessage` → `SendEmailInput`,
  `ClientDraftHtmlMessage` → `DraftEmailInput` (Office365);
  `GraphUserUpdateableV1` → `GraphUserUpdateable` (Office365users); and
  similar simplifications across other clients.
- `CreateBlockBlobInput`, `CreateFileInput`, and `UpdateFileInput` are now
  `string` aliases (previously empty object types).

### Added

- `ManagedIdentityTokenProvider` test suite covering both constructor
  variants, scope validation, null-token handling, and the success path.
- `ConnectorHttpClient` retry/backoff/abort test coverage: transient
  retry, retry exhaustion, exponential backoff, no-retry on `TypeError` /
  `SyntaxError`, pre-aborted signal, and mid-flight abort.

### Changed

- Regenerated all 12 connector extensions in `src/generated/` from the
  latest AzureUX-BPM swagger via `LogicAppsCompiler.exe`.

## [0.1.2-preview] - 2026-05-15

### Added

- Azure Resource Manager (ARM) connector client
- Azure Blob Storage connector client
- Azure Monitor Logs connector client
- IBM MQ connector client
- Microsoft Graph Groups & Users connector client
- Office 365 Users connector client
- OneDrive for Business connector client
- SMTP connector client
- Comprehensive test suites for all 12 connector clients (188 tests across 19 suites)
- Samples for all 12 connectors in 4 module formats (ESM TypeScript, ESM JavaScript, CJS TypeScript, CJS JavaScript)

### Changed

- Regenerated existing connector clients (Kusto, Office 365, SharePoint Online, Teams) from latest CodefulSdkGenerator output
- Updated connector registry (`ConnectorNames`, `ManagedConnectors`) to include all 12 connectors
- Updated README with full connector table and sample directory listing

## [0.1.1-preview] - 2026-05-07

### Changed

- Migrated package to dual ESM/CJS format with separate entry points
- Updated package exports for `@azure/connectors` and `@azure/connectors/generated/*` subpath imports
- Bumped devDependencies (npm-minor-patch group)
- Updated README and CI workflow

## [0.1.0-preview] - 2026-05-04

### Added

- Initial SDK release with core abstractions (`ConnectorClientBase`, `ConnectorClientOptions`, `ConnectorHttpClient`)
- Token providers: `ManagedIdentityTokenProvider` for Azure Managed Identity authentication
- HTTP pipeline with configurable retry policies, exponential backoff, and per-request timeouts
- `ConnectorException` for structured error handling with status codes and response bodies
- Azure Data Explorer (Kusto) connector client (generated)
- Office 365 connector client (generated)
- SharePoint Online connector client (generated)
- Teams connector client (generated)
- Connector registry (`ConnectorNames`, `ManagedConnectors`) for programmatic connector discovery
- Sample usage scripts for Office 365, SharePoint, and Teams connectors

[Unreleased]: https://github.com/Azure/Connectors-NodeJS-SDK/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/Azure/Connectors-NodeJS-SDK/releases/tag/v1.0.0
