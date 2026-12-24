# Effect UI

Effect 4.2 ships the component runtime in `effect/ui`, the DOM renderer in `effect/ui/html`, and headless accessible controls in `effect/ui/kit` (unstable status). Enable TypeScript `strict` and `exactOptionalPropertyTypes` for component inference. See the [Interactive walkthrough](https://ui.effect.website/) for the model and `node_modules/effect/ai-docs/src/90_ui/01_basics/LLMS.md` for version-matched examples.

## Follow an interaction

Views dispatch schema-declared messages; matching pure update handlers update the model, emit parent events, or return runtime commands so the compiler checks DOM event to handler paths.

```ts
import { Effect, Layer, Schema } from "effect";
import { UiSchema } from "effect/ui";
import { BrowserHost, Html } from "effect/ui/html";

const Messages = UiSchema.TaggedEnum({ ToggledDetails: {} });

const Details = Html.component({
  name: "Details",
  model: Schema.Struct({ expanded: Schema.Boolean }),
  message: Messages,
}).make({
  init: () => ({ expanded: false }),
  update: {
    ToggledDetails: ($) => $.evolve({ expanded: (value) => !value }),
  },
  view: (h, model) => h.div(
    h.button.attrs({ "aria-expanded": model.expanded ? "true" : "false" })
      .on("click", Messages.ToggledDetails()).children("Details"),
    model.expanded && h.p("Project details"),
  ),
});

export const mountDetails = (root: HTMLElement) =>
  BrowserHost.mount(Details, {}, root).pipe(Layer.launch, Effect.runFork);
```

- **Commands.** Issue writes via a `Command.Service` with `$.run` from a component that stays mounted until completion. Its layer calls the domain service or typed HTTP client and maps outcomes back to messages.
- **Subscriptions and mounts.** Use a subscription for ongoing input (such as window events) and a mount for work tied to a specific DOM node.

## Choose the owner of each value

| Value | Owner and access |
| --- | --- |
| Parent-controlled input | Read the prop; emit a typed event when the user requests a change. |
| Draft or expanded state | Store in the component model; use `shares` and `reads` when one component owns state for a subtree. |
| API-loaded data | Define a `Query.Service`, declare it in `queries` from props/model, and render `AsyncResult` from `h.queries`. Share a `Query.Tag` between query `tags` and write command `invalidates`. |
| State owned by Effect Atom or used outside the UI tree | Expose via `UiAtom.share` (or `UiAtom.family` for keyed state), declare in `reads`, and issue writes from `update`. Supply the same `AtomRegistry` to the host and external readers/writers. |

## SSR and installed references

- **SSR.** Render with the server host and adopt DOM, models, and query results in the browser with `HtmlHydrate.hydrate`.
- **Installed `90_ui` guides.** `04_data` (queries and writes), `05_state/60_sharing-atoms.ts` (registry bridge), `09_server` (request handling and hydration), and `10_testing` (Story for updates, Scene for views, Play for mounted trees).
