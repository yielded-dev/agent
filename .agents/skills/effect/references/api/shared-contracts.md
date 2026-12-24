# Shared contracts

Use a runtime-neutral domain package as the protocol boundary shared by the server and every typed client.

## Package shape

```text
packages/domain/
├── package.json
└── src/
    ├── models/
    │   ├── ids.ts
    │   ├── errors.ts
    │   └── views.ts
    └── http/
        ├── endpoints/
        │   ├── get-project.ts
        │   └── update-project.ts
        ├── authorization.ts
        ├── project-api.ts
        ├── application-api.ts
        └── index.ts
```

- Export the root API, contract-visible middleware declarations, and genuinely reusable schemas.
- Keep middleware implementations, server handlers, React, database clients, secrets, platform bindings, and runtime layers out of this package.
- Expose `./http`, `./models`, and endpoint subpaths via a workspace export map when consumers need them.

## Model the wire

Use schemas for every external value: reusable named classes for DTOs, branded scalar schemas for identifiers, and serializable tagged errors with HTTP status metadata for expected failures.

```ts
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

export const ProjectId = Schema.String.pipe(Schema.brand("ProjectId"));
export type ProjectId = typeof ProjectId.Type;

export class ProjectDto extends Schema.Class<ProjectDto>("ProjectDto")({
  id: ProjectId,
  name: Schema.NonEmptyString,
}) {}

export class ProjectNotFoundError extends Schema.TaggedError<ProjectNotFoundError>()(
  "ProjectNotFoundError",
  { id: ProjectId },
) {}

export const ProjectNotFound = ProjectNotFoundError.pipe(HttpApiSchema.status("NotFound"));
```

- **Separate success from failure.** Put only successful values in `success` and expected 4xx/5xx failures in `error`; leave defects as defects. Reuse a shared transport-error tuple only when endpoints genuinely share the same set.
- **Match the wire exactly.** Expose `id` if clients receive `id`, even when persistence uses `publicId`, mapping in a small boundary function.
- **Keep DTOs local until shared.** Place endpoint-specific request DTOs beside their endpoint; move them into shared models only when multiple contracts reuse the concept.

## Define one endpoint per file

Declare the complete request and response contract inline.

```ts
import { HttpApiEndpoint } from "effect/http-api";
import { ProjectDto, ProjectId, ProjectNotFound } from "../../models";
import { RequestHeaders } from "../headers";

export const GetProjectEndpoint = HttpApiEndpoint.get("getProject", "/projects/:projectId", {
  params: { projectId: ProjectId },
  headers: RequestHeaders,
  success: ProjectDto,
  error: ProjectNotFound,
});
```

- Treat the operation identifier as a stable protocol name addressed directly by handlers and generated clients.
- Use the installed optional schema operator (such as `Schema.optionalKey`) for optional query values.
- When headers use `Schema.Class`, generated clients may require a constructed class instance rather than a plain object; encode a representative instance in a test if needed to keep the contract explicit.

## Compose groups and the root

```ts
import { HttpApi, HttpApiGroup } from "effect/http-api";
import { GetProjectEndpoint, UpdateProjectEndpoint } from "./endpoints";

export const ProjectsApi = HttpApiGroup.make("projects")
  .add(GetProjectEndpoint, UpdateProjectEndpoint)
  .prefix("/projects");

export const ApplicationApi = HttpApi.make("application").add(ProjectsApi).prefix("/api");
```

Group and root files compose; endpoint files specify. Re-export through index files so server and clients import the same `ApplicationApi` value. A contract change is complete only when affected handlers, callers, tests, and OpenAPI output agree.
